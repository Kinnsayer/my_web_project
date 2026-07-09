package com.energoseti.dto;

import com.energoseti.entity.TariffBasket;

import java.math.BigDecimal;
import java.util.Map;

public record TariffBasketDto(
    Long id,
    String name,
    String slug,
    String description,
    BigDecimal pricePerKwh,
    BigDecimal monthlyFee,
    Map<String, String> features
) {
    public static TariffBasketDto from(TariffBasket entity) {
        return new TariffBasketDto(
            entity.getId(),
            entity.getName(),
            entity.getSlug(),
            entity.getDescription(),
            entity.getPricePerKwh(),
            entity.getMonthlyFee(),
            entity.getFeatures()
        );
    }
}
