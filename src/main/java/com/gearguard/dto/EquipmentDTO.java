package com.gearguard.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EquipmentDTO {
    private Long id;

    @NotBlank(message = "Equipment name is required")
    private String name;

    private String category;

    @NotBlank(message = "Serial number is required")
    private String serialNumber;

    private String department;
    private String location;
    private LocalDate purchaseDate;
    private LocalDate warrantyEndDate;

    @NotNull(message = "Maintenance team is required")
    private Long maintenanceTeamId;

    private String maintenanceTeamName;
    private Long defaultTechnicianId;
    private String defaultTechnicianName;
    private Long ownerId;
    private String ownerName;
    private Boolean isScrapped;
    private Integer openRequestCount;
}
