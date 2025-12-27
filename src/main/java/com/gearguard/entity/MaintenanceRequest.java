package com.gearguard.entity;

import com.gearguard.enums.RequestStage;
import com.gearguard.enums.RequestType;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "maintenance_requests")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MaintenanceRequest {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Subject is required")
    @Column(nullable = false)
    private String subject;
    
    @NotNull(message = "Request type is required")
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RequestType type;
    
    @NotNull(message = "Equipment is required")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "equipment_id", nullable = false)
    private Equipment equipment;
    
    @NotNull(message = "Maintenance team is required")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "maintenance_team_id", nullable = false)
    private MaintenanceTeam maintenanceTeam;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_technician_id")
    private User assignedTechnician;
    
    @NotNull(message = "Stage is required")
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private RequestStage stage = RequestStage.NEW;
    
    @Column
    private LocalDateTime scheduledDate;
    
    @Column
    private Double durationHours;
    
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @Column
    private String description;
}
