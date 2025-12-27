package com.gearguard.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "maintenance_teams")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MaintenanceTeam {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Team name is required")
    @Column(nullable = false)
    private String name;
    
    @OneToMany(mappedBy = "maintenanceTeam", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @Builder.Default
    private List<User> technicians = new ArrayList<>();
    
    @OneToMany(mappedBy = "maintenanceTeam", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @Builder.Default
    private List<Equipment> equipments = new ArrayList<>();
}
