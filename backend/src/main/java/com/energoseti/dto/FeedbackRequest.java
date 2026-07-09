package com.energoseti.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record FeedbackRequest(
    @NotBlank @Size(max = 200)
    String subject,

    @NotBlank @Size(max = 3000)
    String message,

    @Email @NotBlank @Size(max = 150)
    String email
) {}
