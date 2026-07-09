package com.energoseti.dto;

import java.math.BigDecimal;
import java.util.List;

public record BillForecastDto(
    BigDecimal currentBill,
    BigDecimal projectedBill,
    List<BigDecimal> dailyCostsLast7Days
) {}
