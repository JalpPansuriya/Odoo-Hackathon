package com.gearguard.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "equipments")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Equipment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Equipment name is required")
    @Column(nullable = false)
    private String name;

    @Column
    private String category;

    @NotBlank(message = "Serial number is required")
    @Column(nullable = false, unique = true)
    private String serialNumber;

    @Column
    private String department;

    @Column
    private String location;

    @Column
    private LocalDate purchaseDate;

    @Column
    private LocalDate warrantyEndDate;

    @NotNull(message = "Maintenance team is required")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "maintenance_team_id", nullable = false)
    private MaintenanceTeam maintenanceTeam;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "default_technician_id")
    private User defaultTechnician;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_user_id")
    private User owner;

    @Column(nullable = false)
    @Builder.Default
    private Boolean isScrapped = false;

    @OneToMany(mappedBy = "equipment", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @Builder.Default
    private List<MaintenanceRequest> maintenanceRequests = new ArrayList<>();
}
