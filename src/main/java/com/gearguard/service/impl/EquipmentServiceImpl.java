package com.gearguard.service.impl;

import com.gearguard.dto.EquipmentDTO;
import com.gearguard.dto.MaintenanceRequestDTO;
import com.gearguard.entity.Equipment;
import com.gearguard.entity.MaintenanceRequest;
import com.gearguard.entity.MaintenanceTeam;
import com.gearguard.entity.User;
import com.gearguard.exception.ResourceNotFoundException;
import com.gearguard.exception.BusinessException;
import com.gearguard.repository.EquipmentRepository;
import com.gearguard.repository.MaintenanceRequestRepository;
import com.gearguard.repository.MaintenanceTeamRepository;
import com.gearguard.repository.UserRepository;
import com.gearguard.service.EquipmentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.EnumSet;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class EquipmentServiceImpl implements EquipmentService {

    private final EquipmentRepository equipmentRepository;
    private final MaintenanceTeamRepository teamRepository;
    private final UserRepository userRepository;
    private final MaintenanceRequestRepository requestRepository;

    @Override
    public EquipmentDTO createEquipment(EquipmentDTO equipmentDTO) {
        log.info("Creating new equipment: {}", equipmentDTO.getName());

        // Validate serial number uniqueness
        if (equipmentRepository.existsBySerialNumber(equipmentDTO.getSerialNumber())) {
            throw new BusinessException(
                    "Equipment with serial number " + equipmentDTO.getSerialNumber() + " already exists");
        }

        // Validate maintenance team exists
        MaintenanceTeam team = teamRepository.findById(equipmentDTO.getMaintenanceTeamId())
                .orElseThrow(() -> new ResourceNotFoundException("Maintenance team not found"));

        Equipment equipment = Equipment.builder()
                .name(equipmentDTO.getName())
                .category(equipmentDTO.getCategory())
                .serialNumber(equipmentDTO.getSerialNumber())
                .department(equipmentDTO.getDepartment())
                .location(equipmentDTO.getLocation())
                .purchaseDate(equipmentDTO.getPurchaseDate())
                .warrantyEndDate(equipmentDTO.getWarrantyEndDate())
                .maintenanceTeam(team)
                .isScrapped(false)
                .build();

        // Set default technician if provided
        if (equipmentDTO.getDefaultTechnicianId() != null) {
            User technician = userRepository.findById(equipmentDTO.getDefaultTechnicianId())
                    .orElseThrow(() -> new ResourceNotFoundException("Technician not found"));

            // Validate technician belongs to the maintenance team
            if (!technician.getMaintenanceTeam().getId().equals(team.getId())) {
                throw new BusinessException("Technician must belong to the equipment's maintenance team");
            }
            equipment.setDefaultTechnician(technician);
        }

        // Set owner (responsible employee) if provided
        if (equipmentDTO.getOwnerId() != null) {
            User owner = userRepository.findById(equipmentDTO.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Owner not found"));
            equipment.setOwner(owner);
        }

        Equipment saved = equipmentRepository.save(equipment);
        log.info("Equipment created successfully with ID: {}", saved.getId());

        return mapToDTO(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public EquipmentDTO getEquipmentById(Long id) {
        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with ID: " + id));
        return mapToDTO(equipment);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EquipmentDTO> getAllEquipments() {
        return equipmentRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public EquipmentDTO updateEquipment(Long id, EquipmentDTO equipmentDTO) {
        log.info("Updating equipment with ID: {}", id);

        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with ID: " + id));

        // Check serial number uniqueness if changed
        if (!equipment.getSerialNumber().equals(equipmentDTO.getSerialNumber())) {
            if (equipmentRepository.existsBySerialNumber(equipmentDTO.getSerialNumber())) {
                throw new BusinessException(
                        "Equipment with serial number " + equipmentDTO.getSerialNumber() + " already exists");
            }
        }

        equipment.setName(equipmentDTO.getName());
        equipment.setCategory(equipmentDTO.getCategory());
        equipment.setSerialNumber(equipmentDTO.getSerialNumber());
        equipment.setDepartment(equipmentDTO.getDepartment());
        equipment.setLocation(equipmentDTO.getLocation());
        equipment.setPurchaseDate(equipmentDTO.getPurchaseDate());
        equipment.setWarrantyEndDate(equipmentDTO.getWarrantyEndDate());

        // Update maintenance team if changed
        if (!equipment.getMaintenanceTeam().getId().equals(equipmentDTO.getMaintenanceTeamId())) {
            MaintenanceTeam team = teamRepository.findById(equipmentDTO.getMaintenanceTeamId())
                    .orElseThrow(() -> new ResourceNotFoundException("Maintenance team not found"));
            equipment.setMaintenanceTeam(team);
        }

        // Update owner
        if (equipmentDTO.getOwnerId() != null) {
            User owner = userRepository.findById(equipmentDTO.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Owner not found"));
            equipment.setOwner(owner);
        } else {
            equipment.setOwner(null);
        }

        Equipment updated = equipmentRepository.save(equipment);
        log.info("Equipment updated successfully");

        return mapToDTO(updated);
    }

    @Override
    public void deleteEquipment(Long id) {
        log.info("Deleting equipment with ID: {}", id);

        if (!equipmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Equipment not found with ID: " + id);
        }

        equipmentRepository.deleteById(id);
        log.info("Equipment deleted successfully");
    }

    @Override
    @Transactional(readOnly = true)
    public List<MaintenanceRequestDTO> getEquipmentMaintenanceRequests(Long equipmentId) {
        log.info("Fetching maintenance requests for equipment ID: {}", equipmentId);

        if (!equipmentRepository.existsById(equipmentId)) {
            throw new ResourceNotFoundException("Equipment not found with ID: " + equipmentId);
        }

        List<MaintenanceRequest> requests = requestRepository.findByEquipmentId(equipmentId);

        return requests.stream()
                .map(this::mapRequestToDTO)
                .collect(Collectors.toList());
    }

    private EquipmentDTO mapToDTO(Equipment equipment) {
        long openRequestCount = requestRepository.countByEquipmentIdAndStageIn(
                equipment.getId(),
                EnumSet.of(com.gearguard.enums.RequestStage.NEW, com.gearguard.enums.RequestStage.IN_PROGRESS));
        return EquipmentDTO.builder()
                .id(equipment.getId())
                .name(equipment.getName())
                .category(equipment.getCategory())
                .serialNumber(equipment.getSerialNumber())
                .department(equipment.getDepartment())
                .location(equipment.getLocation())
                .purchaseDate(equipment.getPurchaseDate())
                .warrantyEndDate(equipment.getWarrantyEndDate())
                .maintenanceTeamId(equipment.getMaintenanceTeam().getId())
                .maintenanceTeamName(equipment.getMaintenanceTeam().getName())
                .defaultTechnicianId(
                        equipment.getDefaultTechnician() != null ? equipment.getDefaultTechnician().getId() : null)
                .defaultTechnicianName(
                        equipment.getDefaultTechnician() != null ? equipment.getDefaultTechnician().getName() : null)
                .ownerId(equipment.getOwner() != null ? equipment.getOwner().getId() : null)
                .ownerName(equipment.getOwner() != null ? equipment.getOwner().getName() : null)
                .isScrapped(equipment.getIsScrapped())
                .openRequestCount((int) openRequestCount)
                .build();
    }

    private MaintenanceRequestDTO mapRequestToDTO(MaintenanceRequest request) {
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
        if (request.getStage() == com.gearguard.enums.RequestStage.REPAIRED
                || request.getStage() == com.gearguard.enums.RequestStage.SCRAP) {
            return false;
        }
        return request.getScheduledDate().isBefore(java.time.LocalDateTime.now());
    }
}
