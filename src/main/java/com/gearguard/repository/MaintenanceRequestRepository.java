package com.gearguard.repository;

import com.gearguard.entity.MaintenanceRequest;
import com.gearguard.enums.RequestStage;
import com.gearguard.enums.RequestType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Set;

@Repository
public interface MaintenanceRequestRepository extends JpaRepository<MaintenanceRequest, Long> {

    List<MaintenanceRequest> findByEquipmentId(Long equipmentId);

    List<MaintenanceRequest> findByStage(RequestStage stage);

    @Query("SELECT mr FROM MaintenanceRequest mr WHERE mr.type = :type AND mr.scheduledDate IS NOT NULL ORDER BY mr.scheduledDate")
    List<MaintenanceRequest> findPreventiveMaintenanceForCalendar(@Param("type") RequestType type);

    List<MaintenanceRequest> findByMaintenanceTeamId(Long teamId);

    List<MaintenanceRequest> findByAssignedTechnicianId(Long technicianId);

    long countByEquipmentIdAndStageIn(Long equipmentId, Set<RequestStage> stages);

    long countByMaintenanceTeamIdAndStageIn(Long maintenanceTeamId, Set<RequestStage> stages);
}
