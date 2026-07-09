package com.energoseti.controller;

import com.energoseti.dto.UpdateUserRequest;
import com.energoseti.dto.UserDto;
import com.energoseti.entity.User;
import com.energoseti.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@Tag(name = "Пользователи", description = "Профиль текущего пользователя")
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    @Operation(summary = "Получить данные текущего пользователя")
    public ResponseEntity<UserDto> getMe(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(UserDto.from(user));
    }

    @PutMapping("/me")
    @Operation(summary = "Обновить данные профиля")
    public ResponseEntity<UserDto> updateMe(
        @AuthenticationPrincipal User user,
        @Valid @RequestBody UpdateUserRequest request
    ) {
        var updated = userService.update(user.getId(), request);
        return ResponseEntity.ok(updated);
    }
}
