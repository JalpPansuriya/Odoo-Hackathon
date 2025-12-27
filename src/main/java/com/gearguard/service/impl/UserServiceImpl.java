package com.gearguard.service.impl;

import com.gearguard.dto.UserDTO;
import com.gearguard.entity.MaintenanceTeam;
import com.gearguard.entity.User;
import com.gearguard.exception.BusinessException;
import com.gearguard.exception.ResourceNotFoundException;
import com.gearguard.repository.MaintenanceTeamRepository;
import com.gearguard.repository.UserRepository;
import com.gearguard.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final MaintenanceTeamRepository teamRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserDTO createUser(UserDTO userDTO) {
        log.info("Creating new user: {}", userDTO.getEmail());

        // Validate email uniqueness
        if (userRepository.existsByEmail(userDTO.getEmail())) {
            throw new BusinessException("User with email " + userDTO.getEmail() + " already exists");
        }

        User user = User.builder()
                .name(userDTO.getName())
                .email(userDTO.getEmail())
                .password(passwordEncoder.encode("password123")) // Default password
                .role(userDTO.getRole())
                .build();

        // Set maintenance team if provided
        if (userDTO.getMaintenanceTeamId() != null) {
            MaintenanceTeam team = teamRepository.findById(userDTO.getMaintenanceTeamId())
                    .orElseThrow(() -> new ResourceNotFoundException("Maintenance team not found"));
            user.setMaintenanceTeam(team);
        }

        User saved = userRepository.save(user);
        log.info("User created successfully with ID: {}", saved.getId());

        return mapToDTO(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public UserDTO getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + id));
        return mapToDTO(user);
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public UserDTO updateUser(Long id, UserDTO userDTO) {
        log.info("Updating user with ID: {}", id);

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + id));

        // Check email uniqueness if changed
        if (!user.getEmail().equals(userDTO.getEmail())) {
            if (userRepository.existsByEmail(userDTO.getEmail())) {
                throw new BusinessException("User with email " + userDTO.getEmail() + " already exists");
            }
        }

        user.setName(userDTO.getName());
        user.setEmail(userDTO.getEmail());
        user.setRole(userDTO.getRole());

        // Update maintenance team if provided
        if (userDTO.getMaintenanceTeamId() != null) {
            MaintenanceTeam team = teamRepository.findById(userDTO.getMaintenanceTeamId())
                    .orElseThrow(() -> new ResourceNotFoundException("Maintenance team not found"));
            user.setMaintenanceTeam(team);
        } else {
            user.setMaintenanceTeam(null);
        }

        User updated = userRepository.save(user);
        log.info("User updated successfully");

        return mapToDTO(updated);
    }

    @Override
    public void deleteUser(Long id) {
        log.info("Deleting user with ID: {}", id);

        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("User not found with ID: " + id);
        }

        userRepository.deleteById(id);
        log.info("User deleted successfully");
    }

    private UserDTO mapToDTO(User user) {
        return UserDTO.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .maintenanceTeamId(user.getMaintenanceTeam() != null ? user.getMaintenanceTeam().getId() : null)
                .maintenanceTeamName(user.getMaintenanceTeam() != null ? user.getMaintenanceTeam().getName() : null)
                .build();
    }
}
