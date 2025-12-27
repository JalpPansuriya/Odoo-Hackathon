package com.gearguard.controller;

import com.gearguard.dto.AuthRequestDTO;
import com.gearguard.dto.AuthResponseDTO;
import com.gearguard.dto.SignUpRequestDTO;
import com.gearguard.dto.UserDTO;
import com.gearguard.entity.User;
import com.gearguard.enums.UserRole;
import com.gearguard.repository.UserRepository;
import com.gearguard.security.JwtTokenProvider;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Slf4j
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody SignUpRequestDTO request) {
        try {
            log.info("Registration request for email: {}", request.getEmail());
            
            // Check if user already exists
            if (userRepository.findByEmail(request.getEmail()).isPresent()) {
                log.warn("Email already registered: {}", request.getEmail());
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body("Email already registered");
            }

            // Create new user with TECHNICIAN role by default
            User user = User.builder()
                    .name(request.getName())
                    .email(request.getEmail())
                    .password(passwordEncoder.encode(request.getPassword()))
                    .role(UserRole.TECHNICIAN)  // Default role for new sign-ups
                    .build();

            user = userRepository.save(user);
            log.info("User registered successfully with ID: {}", user.getId());

            UserDTO userDTO = UserDTO.builder()
                    .id(user.getId())
                    .name(user.getName())
                    .email(user.getEmail())
                    .role(user.getRole())
                    .build();

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(userDTO);
        } catch (Exception e) {
            log.error("Error during registration", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Registration failed: " + e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> login(@Valid @RequestBody AuthRequestDTO request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()));

        User user = (User) authentication.getPrincipal();
        String token = tokenProvider.generateToken(user);

        UserDTO userDTO = UserDTO.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .maintenanceTeamId(user.getMaintenanceTeam() != null ? user.getMaintenanceTeam().getId() : null)
                .maintenanceTeamName(user.getMaintenanceTeam() != null ? user.getMaintenanceTeam().getName() : null)
                .build();

        AuthResponseDTO response = AuthResponseDTO.builder()
                .token(token)
                .type("Bearer")
                .user(userDTO)
                .build();

        return ResponseEntity.ok(response);
    }
}
