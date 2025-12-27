package com.gearguard.dto;

import com.gearguard.enums.RequestStage;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class KanbanBoardDTO {
    private Map<RequestStage, List<MaintenanceRequestDTO>> board;
}
