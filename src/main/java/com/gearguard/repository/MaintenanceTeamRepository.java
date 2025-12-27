package com.gearguard.repository;

import com.gearguard.entity.MaintenanceTeam;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MaintenanceTeamRepository extends JpaRepository<MaintenanceTeam, Long> {
}
