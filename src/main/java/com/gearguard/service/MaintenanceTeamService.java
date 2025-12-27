package com.gearguard.service;

import com.gearguard.dto.MaintenanceTeamDTO;
import com.gearguard.dto.TeamDetailDTO;

import java.util.List;

public interface MaintenanceTeamService {
    MaintenanceTeamDTO createTeam(MaintenanceTeamDTO teamDTO);

    MaintenanceTeamDTO getTeamById(Long id);

    List<MaintenanceTeamDTO> getAllTeams();

    MaintenanceTeamDTO updateTeam(Long id, MaintenanceTeamDTO teamDTO);

    void deleteTeam(Long id);

    /**
     * Get full team details including technicians and equipments
     */
    TeamDetailDTO getTeamDetails(Long id);

    /**
     * Add an existing user as a technician to the team
     */
    MaintenanceTeamDTO addMember(Long teamId, Long userId);
}
