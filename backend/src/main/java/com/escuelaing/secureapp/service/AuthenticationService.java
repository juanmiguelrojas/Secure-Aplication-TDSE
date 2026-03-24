package com.escuelaing.secureapp.service;

import com.escuelaing.secureapp.dto.LoginRequest;
import com.escuelaing.secureapp.dto.LoginResponse;
import com.escuelaing.secureapp.dto.RegisterRequest;
import com.escuelaing.secureapp.model.User;
import com.escuelaing.secureapp.repository.UserRepository;
import com.escuelaing.secureapp.security.JwtTokenProvider;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthenticationService {

    private final UserRepository userRepository;
    private final JwtTokenProvider tokenProvider;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthenticationService(UserRepository userRepository, JwtTokenProvider tokenProvider) {
        this.userRepository = userRepository;
        this.tokenProvider = tokenProvider;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    /**
     * Registra un nuevo usuario con contraseña hasheada (BCrypt)
     */
    public LoginResponse register(RegisterRequest request) {
        // Validaciones
        if (request.getUsername() == null || request.getUsername().trim().isEmpty()) {
            return new LoginResponse(null, null, "Username no puede estar vacío");
        }

        if (request.getPassword() == null || request.getPassword().length() < 8) {
            return new LoginResponse(null, null, "Password debe tener mínimo 8 caracteres");
        }

        if (!request.getPassword().equals(request.getConfirmPassword())) {
            return new LoginResponse(null, null, "Las contraseñas no coinciden");
        }

        if (userRepository.existsByUsername(request.getUsername())) {
            return new LoginResponse(null, null, "El usuario ya existe");
        }

        // Crear usuario con contraseña hasheada
        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword())); // Hasheada con BCrypt
        user.setEnabled(true);

        userRepository.save(user);

        // Generar token JWT
        String token = tokenProvider.generateToken(user.getUsername());

        return new LoginResponse(token, user.getUsername(), "Usuario registrado exitosamente");
    }

    /**
     * Autentica un usuario y devuelve un JWT token
     */
    public LoginResponse authenticate(LoginRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
                .orElse(null);

        if (user == null) {
            return new LoginResponse(null, null, "Usuario no encontrado");
        }

        // Verificar contraseña hasheada
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return new LoginResponse(null, null, "Contraseña incorrecta");
        }

        if (!user.isEnabled()) {
            return new LoginResponse(null, null, "Usuario deshabilitado");
        }

        // Generar token JWT
        String token = tokenProvider.generateToken(user.getUsername());

        return new LoginResponse(token, user.getUsername(), "Login exitoso");
    }

    /**
     * Obtiene la información del usuario a partir del token
     */
    public User getUserFromToken(String token) {
        if (!tokenProvider.validateToken(token)) {
            return null;
        }

        String username = tokenProvider.getUsernameFromToken(token);
        return userRepository.findByUsername(username).orElse(null);
    }
}
