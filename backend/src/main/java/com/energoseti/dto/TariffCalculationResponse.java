package com.energoseti.dto;

import java.math.BigDecimal;
import java.util.List;

public record TariffCalculationResponse(
    TariffBasketDto recommendedBasket,
    BigDecimal estimatedBillMin,
    BigDecimal estimatedBillMax,
    List<TariffBasketDto> alternatives
) {}
