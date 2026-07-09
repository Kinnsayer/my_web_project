package com.energoseti.dto;

import java.math.BigDecimal;
import java.util.List;

public record DashboardDto(
    TariffBasketDto currentTariff,
    BillForecastDto billForecast,
    List<ConsumptionPointDto> consumptionLast7Days,
    LoadAnalysisDto loadAnalysis
) {}
