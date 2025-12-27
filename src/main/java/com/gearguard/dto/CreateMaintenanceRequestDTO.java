package com.gearguard.dto;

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
public class CreateMaintenanceRequestDTO {
    @NotBlank(message = "Subject is required")
    private String subject;

    @NotNull(message = "Request type is required")
    private RequestType type;

    @NotNull(message = "Equipment ID is required")
    private Long equipmentId;

    private LocalDateTime scheduledDate;
    private String description;
}
