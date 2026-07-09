package com.energoseti.dto;

import java.math.BigDecimal;

public record ConsumptionPointDto(
    String hour,
    BigDecimal kwh,
    String priceZone
) {}
