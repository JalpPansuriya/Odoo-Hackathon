package com.gearguard.dto;

import com.gearguard.enums.RequestStage;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UpdateRequestStageDTO {
    @NotNull(message = "Stage is required")
    private RequestStage stage;
    
    private Double durationHours;
}
