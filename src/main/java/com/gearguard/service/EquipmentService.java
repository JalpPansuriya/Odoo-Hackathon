package com.gearguard.service;

import com.gearguard.dto.EquipmentDTO;
import com.gearguard.dto.MaintenanceRequestDTO;

import java.util.List;

public interface EquipmentService {
    EquipmentDTO createEquipment(EquipmentDTO equipmentDTO);

    EquipmentDTO getEquipmentById(Long id);

    List<EquipmentDTO> getAllEquipments();

    EquipmentDTO updateEquipment(Long id, EquipmentDTO equipmentDTO);

    void deleteEquipment(Long id);

    List<MaintenanceRequestDTO> getEquipmentMaintenanceRequests(Long equipmentId);
}
