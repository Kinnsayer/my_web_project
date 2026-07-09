package com.energoseti.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;

public record MeterReadingRequest(
    @NotNull @Positive
    BigDecimal value
) {}
