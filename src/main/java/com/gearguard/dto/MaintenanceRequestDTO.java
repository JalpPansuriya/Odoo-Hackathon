package com.gearguard.dto;

import com.gearguard.enums.RequestStage;
import com.gearguard.enums.RequestType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MaintenanceRequestDTO {
    private Long id;

    @NotBlank(message = "Subject is required")
    private String subject;

    @NotNull(message = "Request type is required")
    private RequestType type;

    @NotNull(message = "Equipment is required")
    private Long equipmentId;

    private String equipmentName;
    private String equipmentCategory;
    private Long maintenanceTeamId;
    private String maintenanceTeamName;
    private Long assignedTechnicianId;
    private String assignedTechnicianName;

    @NotNull(message = "Stage is required")
    private RequestStage stage;

    private LocalDateTime scheduledDate;
    private Double durationHours;
    private LocalDateTime createdAt;
    private String description;
    private Boolean overdue;
}
