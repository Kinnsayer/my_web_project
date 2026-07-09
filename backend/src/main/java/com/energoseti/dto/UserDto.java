package com.energoseti.dto;

import com.energoseti.entity.User;

public record UserDto(
    Long id,
    String email,
    String phone,
    String fullName,
    String address,
    String createdAt
) {
    public static UserDto from(User user) {
        return new UserDto(
            user.getId(),
            user.getEmail(),
            user.getPhone(),
            user.getFullName(),
            user.getAddress(),
            user.getCreatedAt().toString()
        );
    }
}
