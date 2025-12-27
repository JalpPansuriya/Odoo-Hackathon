package com.gearguard.service.impl;

import com.gearguard.dto.*;
import com.gearguard.entity.Equipment;
import com.gearguard.entity.MaintenanceRequest;
import com.gearguard.entity.MaintenanceTeam;
import com.gearguard.entity.User;
import com.gearguard.enums.RequestStage;
import com.gearguard.enums.RequestType;
import com.gearguard.exception.BusinessException;
import com.gearguard.exception.ResourceNotFoundException;
import com.gearguard.repository.EquipmentRepository;
import com.gearguard.repository.MaintenanceRequestRepository;
import com.gearguard.repository.UserRepository;
import com.gearguard.repository.MaintenanceTeamRepository;
import com.gearguard.service.MaintenanceRequestService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class MaintenanceRequestServiceImpl implements MaintenanceRequestService {

    private final MaintenanceRequestRepository requestRepository;
    private final EquipmentRepository equipmentRepository;
    private final UserRepository userRepository;
    private final MaintenanceTeamRepository teamRepository;

    @Override
    public MaintenanceRequestDTO createRequest(CreateMaintenanceRequestDTO createDTO) {
        log.info("Creating new maintenance request for equipment ID: {}", createDTO.getEquipmentId());

        // Fetch equipment and validate
        Equipment equipment = equipmentRepository.findById(createDTO.getEquipmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found"));

        // Business Rule: Prevent requests for scrapped equipment
        if (equipment.getIsScrapped()) {
            throw new BusinessException("Cannot create maintenance request for scrapped equipment");
        }

        // Business Rule: Preventive maintenance must have scheduled date
        if (createDTO.getType() == RequestType.PREVENTIVE && createDTO.getScheduledDate() == null) {
            throw new BusinessException("Scheduled date is mandatory for preventive maintenance");
        }

        // Business Logic: Auto-fill maintenance team from equipment
        MaintenanceTeam team = equipment.getMaintenanceTeam();

        // Auto-fill default technician when it belongs to the same maintenance team
        User defaultTechnician = equipment.getDefaultTechnician();
        if (defaultTechnician != null && !defaultTechnician.getMaintenanceTeam().getId().equals(team.getId())) {
            throw new BusinessException("Default technician must belong to the equipment's maintenance team");
        }

        MaintenanceRequest request = MaintenanceRequest.builder()
            .subject(createDTO.getSubject())
            .type(createDTO.getType())
            .equipment(equipment)
            .maintenanceTeam(team)
            .assignedTechnician(defaultTechnician)
            .stage(RequestStage.NEW)
            .scheduledDate(createDTO.getScheduledDate())
            .description(createDTO.getDescription())
            .build();

        MaintenanceRequest saved = requestRepository.save(request);
        log.info("Maintenance request created successfully with ID: {}", saved.getId());

        return mapToDTO(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public MaintenanceRequestDTO getRequestById(Long id) {
        MaintenanceRequest request = requestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Maintenance request not found with ID: " + id));
        return mapToDTO(request);
    }

    @Override
    @Transactional(readOnly = true)
    public List<MaintenanceRequestDTO> getAllRequests() {
        return requestRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public MaintenanceRequestDTO updateRequestStage(Long id, UpdateRequestStageDTO updateDTO) {
        log.info("Updating request stage for ID: {} to {}", id, updateDTO.getStage());

        MaintenanceRequest request = requestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Maintenance request not found with ID: " + id));

        RequestStage oldStage = request.getStage();
        RequestStage newStage = updateDTO.getStage();

        // Business Rule: Stage transition validation
        validateStageTransition(oldStage, newStage);

        request.setStage(newStage);

        // Set duration if moving to REPAIRED
        if (newStage == RequestStage.REPAIRED && updateDTO.getDurationHours() != null) {
            request.setDurationHours(updateDTO.getDurationHours());
        }

        // Business Rule: Mark equipment as scrapped if stage becomes SCRAP
        if (newStage == RequestStage.SCRAP) {
            Equipment equipment = request.getEquipment();
            equipment.setIsScrapped(true);
            equipmentRepository.save(equipment);
            log.info("Equipment ID {} marked as scrapped", equipment.getId());
        }

        MaintenanceRequest updated = requestRepository.save(request);
        log.info("Request stage updated successfully from {} to {}", oldStage, newStage);

        return mapToDTO(updated);
    }

    @Override
    public MaintenanceRequestDTO assignTechnician(Long requestId, AssignTechnicianDTO assignDTO) {
        log.info("Assigning technician {} to request {}", assignDTO.getTechnicianId(), requestId);

        MaintenanceRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Maintenance request not found"));

        User technician = userRepository.findById(assignDTO.getTechnicianId())
                .orElseThrow(() -> new ResourceNotFoundException("Technician not found"));

        // Business Rule: Technician must belong to the request's maintenance team
        if (!technician.getMaintenanceTeam().getId().equals(request.getMaintenanceTeam().getId())) {
            throw new BusinessException("Technician must belong to the request's maintenance team");
        }

        request.setAssignedTechnician(technician);

        MaintenanceRequest updated = requestRepository.save(request);
        log.info("Technician assigned successfully");

        return mapToDTO(updated);
    }

    @Override
    @Transactional(readOnly = true)
    public KanbanBoardDTO getKanbanBoard() {
        log.info("Fetching Kanban board data");

        List<MaintenanceRequest> allRequests = requestRepository.findAll();

        Map<RequestStage, List<MaintenanceRequestDTO>> board = Arrays.stream(RequestStage.values())
                .collect(Collectors.toMap(
                        stage -> stage,
                        stage -> allRequests.stream()
                                .filter(r -> r.getStage() == stage)
                                .map(this::mapToDTO)
                                .collect(Collectors.toList()),
                        (a, b) -> a,
                        LinkedHashMap::new));

        return KanbanBoardDTO.builder()
                .board(board)
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public List<MaintenanceRequestDTO> getCalendarView() {
        log.info("Fetching calendar view for preventive maintenance");

        List<MaintenanceRequest> preventiveRequests = requestRepository
                .findPreventiveMaintenanceForCalendar(RequestType.PREVENTIVE);

        return preventiveRequests.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteRequest(Long id) {
        log.info("Deleting maintenance request with ID: {}", id);

        if (!requestRepository.existsById(id)) {
            throw new ResourceNotFoundException("Maintenance request not found with ID: " + id);
        }

        requestRepository.deleteById(id);
        log.info("Maintenance request deleted successfully");
    }

    @Override
    public MaintenanceRequestDTO allocateIfTeamFree(Long requestId) {
        log.info("Allocating request {} if team is free", requestId);

        MaintenanceRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Maintenance request not found"));

        Long teamId = request.getMaintenanceTeam().getId();

        long activeCount = requestRepository.countByMaintenanceTeamIdAndStageIn(
                teamId,
                java.util.Set.of(RequestStage.NEW, RequestStage.IN_PROGRESS)
        );

        if (activeCount > 0 && request.getStage() != RequestStage.IN_PROGRESS) {
            throw new BusinessException("Team is busy with another active request");
        }

        // Start work by moving to IN_PROGRESS if not already
        if (request.getStage() == RequestStage.NEW) {
            request.setStage(RequestStage.IN_PROGRESS);
            request = requestRepository.save(request);
            log.info("Request {} moved to IN_PROGRESS", requestId);
        }

        return mapToDTO(request);
    }

    private void validateStageTransition(RequestStage from, RequestStage to) {
        // Define valid transitions
        Map<RequestStage, List<RequestStage>> validTransitions = Map.of(
                RequestStage.NEW, List.of(RequestStage.IN_PROGRESS, RequestStage.SCRAP),
                RequestStage.IN_PROGRESS, List.of(RequestStage.REPAIRED, RequestStage.SCRAP),
                RequestStage.REPAIRED, List.of(RequestStage.SCRAP),
                RequestStage.SCRAP, List.of() // No transitions from SCRAP
        );

        if (!validTransitions.get(from).contains(to) && from != to) {
            throw new BusinessException("Invalid stage transition from " + from + " to " + to);
        }
    }

    private MaintenanceRequestDTO mapToDTO(MaintenanceRequest request) {
        return MaintenanceRequestDTO.builder()
                .id(request.getId())
                .subject(request.getSubject())
                .type(request.getType())
                .equipmentId(request.getEquipment().getId())
                .equipmentName(request.getEquipment().getName())
                .equipmentCategory(request.getEquipment().getCategory())
                .maintenanceTeamId(request.getMaintenanceTeam().getId())
                .maintenanceTeamName(request.getMaintenanceTeam().getName())
                .assignedTechnicianId(
                        request.getAssignedTechnician() != null ? request.getAssignedTechnician().getId() : null)
                .assignedTechnicianName(
                        request.getAssignedTechnician() != null ? request.getAssignedTechnician().getName() : null)
                .stage(request.getStage())
                .scheduledDate(request.getScheduledDate())
                .durationHours(request.getDurationHours())
                .createdAt(request.getCreatedAt())
                .description(request.getDescription())
                .overdue(isOverdue(request))
                .build();
    }

    private boolean isOverdue(MaintenanceRequest request) {
        if (request.getScheduledDate() == null) {
            return false;
        }
        if (request.getStage() == RequestStage.REPAIRED || request.getStage() == RequestStage.SCRAP) {
            return false;
        }
        return request.getScheduledDate().isBefore(LocalDateTime.now());
    }
}
