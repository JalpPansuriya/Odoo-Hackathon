package com.gearguard.controller;

import com.gearguard.dto.*;
import com.gearguard.service.MaintenanceRequestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/maintenance-requests")
@RequiredArgsConstructor
public class MaintenanceRequestController {

    private final MaintenanceRequestService requestService;

    @PostMapping
    public ResponseEntity<MaintenanceRequestDTO> createRequest(
            @Valid @RequestBody CreateMaintenanceRequestDTO createDTO) {
        MaintenanceRequestDTO created = requestService.createRequest(createDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/{id}")
    public ResponseEntity<MaintenanceRequestDTO> getRequestById(@PathVariable Long id) {
        MaintenanceRequestDTO request = requestService.getRequestById(id);
        return ResponseEntity.ok(request);
    }

    @GetMapping
    public ResponseEntity<List<MaintenanceRequestDTO>> getAllRequests() {
        List<MaintenanceRequestDTO> requests = requestService.getAllRequests();
        return ResponseEntity.ok(requests);
    }

    /**
     * Update request stage - implements workflow logic
     */
    @PatchMapping("/{id}/stage")
    @PreAuthorize("hasAnyRole('MANAGER', 'TECHNICIAN')")
    public ResponseEntity<MaintenanceRequestDTO> updateRequestStage(
            @PathVariable Long id,
            @Valid @RequestBody UpdateRequestStageDTO updateDTO) {
        MaintenanceRequestDTO updated = requestService.updateRequestStage(id, updateDTO);
        return ResponseEntity.ok(updated);
    }

    /**
     * Assign technician to request
     */
    @PatchMapping("/{id}/assign")
    @PreAuthorize("hasAnyRole('MANAGER', 'TECHNICIAN')")
    public ResponseEntity<MaintenanceRequestDTO> assignTechnician(
            @PathVariable Long id,
            @Valid @RequestBody AssignTechnicianDTO assignDTO) {
        MaintenanceRequestDTO updated = requestService.assignTechnician(id, assignDTO);
        return ResponseEntity.ok(updated);
    }

    /**
     * Get Kanban board - grouped by stage
     */
    @GetMapping("/kanban")
    public ResponseEntity<KanbanBoardDTO> getKanbanBoard() {
        KanbanBoardDTO kanban = requestService.getKanbanBoard();
        return ResponseEntity.ok(kanban);
    }

    /**
     * Get calendar view - preventive maintenance only
     */
    @GetMapping("/calendar")
    public ResponseEntity<List<MaintenanceRequestDTO>> getCalendarView() {
        List<MaintenanceRequestDTO> calendar = requestService.getCalendarView();
        return ResponseEntity.ok(calendar);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<Void> deleteRequest(@PathVariable Long id) {
        requestService.deleteRequest(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * Allocate (start) a request if the maintenance team is free.
     */
    @PostMapping("/{id}/allocate")
    @PreAuthorize("hasAnyRole('MANAGER', 'TECHNICIAN')")
    public ResponseEntity<MaintenanceRequestDTO> allocateIfTeamFree(@PathVariable Long id) {
        MaintenanceRequestDTO result = requestService.allocateIfTeamFree(id);
        return ResponseEntity.ok(result);
    }
}
