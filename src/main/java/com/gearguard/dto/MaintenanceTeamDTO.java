package com.gearguard.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MaintenanceTeamDTO {
    private Long id;
    
    @NotBlank(message = "Team name is required")
    private String name;
    
    private Integer technicianCount;

    private Integer activeRequestsCount;

    private Boolean busy;
}
