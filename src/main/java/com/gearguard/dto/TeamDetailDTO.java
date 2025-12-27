package com.gearguard.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TeamDetailDTO {
    private Long id;
    private String name;
    private Integer technicianCount;
    private Integer equipmentCount;
    private Integer activeRequestsCount;
    private Boolean busy;

    private List<UserDTO> technicians;
    private List<EquipmentDTO> equipments;
}
