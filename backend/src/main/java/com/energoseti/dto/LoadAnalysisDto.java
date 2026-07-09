package com.energoseti.dto;

import java.math.BigDecimal;

public record LoadAnalysisDto(
    BigDecimal nightSharePercent,
    BigDecimal potentialSavings,
    String recommendation
) {}
