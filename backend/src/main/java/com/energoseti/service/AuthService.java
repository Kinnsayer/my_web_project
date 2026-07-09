package com.energoseti.service;

import com.energoseti.dto.*;
import com.energoseti.entity.User;
import com.energoseti.exception.BadRequestException;
import com.energoseti.repository.UserRepository;
import com.energoseti.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new BadRequestException("Пользователь с таким email уже существует");
        }

        var user = User.builder()
            .email(request.email())
            .passwordHash(passwordEncoder.encode(request.password()))
            .phone(request.phone())
            .fullName(request.fullName())
            .address(request.address())
            .build();

        user = userRepository.save(user);
        var token = jwtUtil.generateToken(user.getId(), user.getEmail());
        return new AuthResponse(token, UserDto.from(user));
    }

    public AuthResponse login(LoginRequest request) {
        var user = userRepository.findByEmail(request.email())
            .orElseThrow(() -> new BadRequestException("Неверный email или пароль"));

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new BadRequestException("Неверный email или пароль");
        }

        var token = jwtUtil.generateToken(user.getId(), user.getEmail());
        return new AuthResponse(token, UserDto.from(user));
    }
}
