package com.gearguard.controller;

import com.gearguard.dto.MaintenanceTeamDTO;
import com.gearguard.dto.TeamDetailDTO;
import com.gearguard.dto.AssignTechnicianDTO;
import com.gearguard.service.MaintenanceTeamService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/maintenance-teams")
@RequiredArgsConstructor
public class MaintenanceTeamController {

    private final MaintenanceTeamService teamService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MaintenanceTeamDTO> createTeam(@Valid @RequestBody MaintenanceTeamDTO teamDTO) {
        MaintenanceTeamDTO created = teamService.createTeam(teamDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/{id}")
    public ResponseEntity<MaintenanceTeamDTO> getTeamById(@PathVariable Long id) {
        MaintenanceTeamDTO team = teamService.getTeamById(id);
        return ResponseEntity.ok(team);
    }

    @GetMapping
    public ResponseEntity<List<MaintenanceTeamDTO>> getAllTeams() {
        List<MaintenanceTeamDTO> teams = teamService.getAllTeams();
        return ResponseEntity.ok(teams);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MaintenanceTeamDTO> updateTeam(
            @PathVariable Long id,
            @Valid @RequestBody MaintenanceTeamDTO teamDTO) {
        MaintenanceTeamDTO updated = teamService.updateTeam(id, teamDTO);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteTeam(@PathVariable Long id) {
        teamService.deleteTeam(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * Get full team details: technicians and equipments
     */
    @GetMapping("/{id}/details")
    public ResponseEntity<TeamDetailDTO> getTeamDetails(@PathVariable Long id) {
        TeamDetailDTO details = teamService.getTeamDetails(id);
        return ResponseEntity.ok(details);
    }

    /**
     * Add an existing user as a member to the team
     */
    @PostMapping("/{id}/members")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public ResponseEntity<MaintenanceTeamDTO> addMember(
            @PathVariable Long id,
            @Valid @RequestBody AssignTechnicianDTO dto) {
        MaintenanceTeamDTO updated = teamService.addMember(id, dto.getTechnicianId());
        return ResponseEntity.ok(updated);
    }
}
