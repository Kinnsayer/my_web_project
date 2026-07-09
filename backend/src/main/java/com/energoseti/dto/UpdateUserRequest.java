package com.energoseti.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;

public record UpdateUserRequest(
    @Size(max = 20) String phone,

    @Size(max = 200) String fullName,

    @Size(max = 500) String address
) {}
