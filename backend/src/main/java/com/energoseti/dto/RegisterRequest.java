package com.energoseti.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
    @NotBlank @Email @Size(max = 150)
    String email,

    @NotBlank @Size(min = 6, max = 100)
    String password,

    @Size(max = 20)
    String phone,

    @Size(max = 200)
    String fullName,

    @Size(max = 500)
    String address
) {}
