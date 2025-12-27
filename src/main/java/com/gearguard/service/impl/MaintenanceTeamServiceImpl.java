package com.gearguard.service.impl;

import com.gearguard.dto.MaintenanceTeamDTO;
import com.gearguard.dto.TeamDetailDTO;
import com.gearguard.dto.UserDTO;
import com.gearguard.dto.EquipmentDTO;
import com.gearguard.enums.RequestStage;
import com.gearguard.entity.MaintenanceTeam;
import com.gearguard.entity.User;
import com.gearguard.entity.Equipment;
import com.gearguard.exception.ResourceNotFoundException;
import com.gearguard.repository.MaintenanceTeamRepository;
import com.gearguard.repository.UserRepository;
import com.gearguard.repository.MaintenanceRequestRepository;
import com.gearguard.service.MaintenanceTeamService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class MaintenanceTeamServiceImpl implements MaintenanceTeamService {

    private final MaintenanceTeamRepository teamRepository;
    private final UserRepository userRepository;
    private final MaintenanceRequestRepository requestRepository;

    @Override
    public MaintenanceTeamDTO createTeam(MaintenanceTeamDTO teamDTO) {
        log.info("Creating new maintenance team: {}", teamDTO.getName());

        MaintenanceTeam team = MaintenanceTeam.builder()
                .name(teamDTO.getName())
                .build();

        MaintenanceTeam saved = teamRepository.save(team);
        log.info("Maintenance team created successfully with ID: {}", saved.getId());

        return mapToDTO(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public MaintenanceTeamDTO getTeamById(Long id) {
        MaintenanceTeam team = teamRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Maintenance team not found with ID: " + id));
        return mapToDTO(team);
    }

    @Override
    @Transactional(readOnly = true)
    public List<MaintenanceTeamDTO> getAllTeams() {
        return teamRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public MaintenanceTeamDTO updateTeam(Long id, MaintenanceTeamDTO teamDTO) {
        log.info("Updating maintenance team with ID: {}", id);

        MaintenanceTeam team = teamRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Maintenance team not found with ID: " + id));

        team.setName(teamDTO.getName());

        MaintenanceTeam updated = teamRepository.save(team);
        log.info("Maintenance team updated successfully");

        return mapToDTO(updated);
    }

    @Override
    public void deleteTeam(Long id) {
        log.info("Deleting maintenance team with ID: {}", id);

        if (!teamRepository.existsById(id)) {
            throw new ResourceNotFoundException("Maintenance team not found with ID: " + id);
        }

        teamRepository.deleteById(id);
        log.info("Maintenance team deleted successfully");
    }

        @Override
        @Transactional(readOnly = true)
        public TeamDetailDTO getTeamDetails(Long id) {
        MaintenanceTeam team = teamRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Maintenance team not found with ID: " + id));

        List<UserDTO> techs = team.getTechnicians().stream()
            .map(this::mapUser)
            .collect(Collectors.toList());

        List<EquipmentDTO> eqs = team.getEquipments().stream()
            .map(this::mapEquipment)
            .collect(Collectors.toList());

        int activeCount = (int) requestRepository.countByMaintenanceTeamIdAndStageIn(
            team.getId(),
            java.util.Set.of(RequestStage.NEW, RequestStage.IN_PROGRESS)
        );

        return TeamDetailDTO.builder()
            .id(team.getId())
            .name(team.getName())
            .technicianCount(techs.size())
            .equipmentCount(eqs.size())
            .technicians(techs)
            .equipments(eqs)
            .activeRequestsCount(activeCount)
            .busy(activeCount > 0)
            .build();
        }

        @Override
        public MaintenanceTeamDTO addMember(Long teamId, Long userId) {
        MaintenanceTeam team = teamRepository.findById(teamId)
            .orElseThrow(() -> new ResourceNotFoundException("Maintenance team not found with ID: " + teamId));

        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        user.setMaintenanceTeam(team);
        userRepository.save(user);

        return mapToDTO(teamRepository.findById(teamId).orElse(team));
        }

    private MaintenanceTeamDTO mapToDTO(MaintenanceTeam team) {
        int activeCount = (int) requestRepository.countByMaintenanceTeamIdAndStageIn(
            team.getId(),
            java.util.Set.of(RequestStage.NEW, RequestStage.IN_PROGRESS)
        );

        return MaintenanceTeamDTO.builder()
                .id(team.getId())
                .name(team.getName())
                .technicianCount(team.getTechnicians() != null ? team.getTechnicians().size() : 0)
            .activeRequestsCount(activeCount)
            .busy(activeCount > 0)
                .build();
    }

    private UserDTO mapUser(User user) {
        return UserDTO.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .maintenanceTeamId(user.getMaintenanceTeam() != null ? user.getMaintenanceTeam().getId() : null)
                .maintenanceTeamName(user.getMaintenanceTeam() != null ? user.getMaintenanceTeam().getName() : null)
                .build();
    }

    private EquipmentDTO mapEquipment(Equipment e) {
        return EquipmentDTO.builder()
                .id(e.getId())
                .name(e.getName())
                .category(e.getCategory())
                .serialNumber(e.getSerialNumber())
                .department(e.getDepartment())
                .location(e.getLocation())
                .purchaseDate(e.getPurchaseDate())
                .warrantyEndDate(e.getWarrantyEndDate())
                .maintenanceTeamId(e.getMaintenanceTeam() != null ? e.getMaintenanceTeam().getId() : null)
                .maintenanceTeamName(e.getMaintenanceTeam() != null ? e.getMaintenanceTeam().getName() : null)
                .defaultTechnicianId(e.getDefaultTechnician() != null ? e.getDefaultTechnician().getId() : null)
                .defaultTechnicianName(e.getDefaultTechnician() != null ? e.getDefaultTechnician().getName() : null)
                .ownerId(e.getOwner() != null ? e.getOwner().getId() : null)
                .ownerName(e.getOwner() != null ? e.getOwner().getName() : null)
                .isScrapped(Boolean.TRUE.equals(e.getIsScrapped()))
                .build();
    }
}
