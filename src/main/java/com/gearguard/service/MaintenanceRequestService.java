package com.gearguard.service;

import com.gearguard.dto.*;
import com.gearguard.enums.RequestType;

import java.util.List;

public interface MaintenanceRequestService {
    MaintenanceRequestDTO createRequest(CreateMaintenanceRequestDTO createDTO);

    MaintenanceRequestDTO getRequestById(Long id);

    List<MaintenanceRequestDTO> getAllRequests();

    MaintenanceRequestDTO updateRequestStage(Long id, UpdateRequestStageDTO updateDTO);

    MaintenanceRequestDTO assignTechnician(Long requestId, AssignTechnicianDTO assignDTO);

    KanbanBoardDTO getKanbanBoard();

    List<MaintenanceRequestDTO> getCalendarView();

    void deleteRequest(Long id);

    /**
     * If the request's maintenance team is free (no active requests), start work by moving
     * the request to IN_PROGRESS; otherwise, throw a business exception.
     */
    MaintenanceRequestDTO allocateIfTeamFree(Long requestId);
}
