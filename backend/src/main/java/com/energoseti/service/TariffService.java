package com.energoseti.service;

import com.energoseti.dto.*;
import com.energoseti.exception.ResourceNotFoundException;
import com.energoseti.repository.TariffBasketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TariffService {

    private final TariffBasketRepository tariffRepository;

    public List<TariffBasketDto> getAll() {
        return tariffRepository.findByIsActiveTrue().stream()
            .map(TariffBasketDto::from)
            .toList();
    }

    public TariffBasketDto getBySlug(String slug) {
        var tariff = tariffRepository.findBySlugAndIsActiveTrue(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Тарифная корзина не найдена: " + slug));
        return TariffBasketDto.from(tariff);
    }

    public TariffCalculationResponse calculate(TariffCalculationRequest request) {
        var tariffs = tariffRepository.findByIsActiveTrue();

        if (tariffs.isEmpty()) {
            throw new ResourceNotFoundException("Нет доступных тарифных корзин");
        }

        var consumption = request.consumptionKwh();

        // Считаем прогноз счёта для каждого тарифа:
        // total = consumption * pricePerKwh + monthlyFee
        // min = total * 0.9 (нижняя граница), max = total * 1.1 (верхняя)
        record Scored(BigDecimal min, BigDecimal max, com.energoseti.entity.TariffBasket tariff) {}
        var scored = tariffs.stream()
            .map(t -> {
                var total = t.getPricePerKwh().multiply(consumption)
                    .add(t.getMonthlyFee())
                    .setScale(2, RoundingMode.HALF_UP);
                var min = total.multiply(new BigDecimal("0.90")).setScale(0, RoundingMode.HALF_UP);
                var max = total.multiply(new BigDecimal("1.10")).setScale(0, RoundingMode.HALF_UP);
                return new Scored(min, max, t);
            })
            .toList();

        // Если указан желаемый платёж — фильтруем
        com.energoseti.entity.TariffBasket recommended;
        if (request.desiredPaymentRub() != null) {
            var desired = request.desiredPaymentRub();
            recommended = scored.stream()
                .filter(s -> s.max.compareTo(desired) <= 0)
                .min(Comparator.comparing(s -> s.max))
                .map(Scored::tariff)
                .orElseGet(() -> scored.stream()
                    .min(Comparator.comparing(s -> s.max))
                    .map(Scored::tariff)
                    .orElseThrow());
        } else {
            recommended = scored.stream()
                .min(Comparator.comparing(s -> s.max))
                .map(Scored::tariff)
                .orElseThrow();
        }

        var recScored = scored.stream()
            .filter(s -> s.tariff.getId().equals(recommended.getId()))
            .findFirst()
            .orElseThrow();

        var alternatives = scored.stream()
            .filter(s -> !s.tariff.getId().equals(recommended.getId()))
            .map(s -> TariffBasketDto.from(s.tariff))
            .toList();

        return new TariffCalculationResponse(
            TariffBasketDto.from(recommended),
            recScored.min,
            recScored.max,
            alternatives
        );
    }
}
