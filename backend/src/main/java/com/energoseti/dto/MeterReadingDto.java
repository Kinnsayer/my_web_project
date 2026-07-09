package com.energoseti.dto;

import java.math.BigDecimal;
import java.time.Instant;

public record MeterReadingDto(
    Long id,
    BigDecimal value,
    Instant submittedAt
) {}
