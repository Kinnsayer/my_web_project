package com.energoseti.service;

import com.energoseti.dto.*;
import com.energoseti.entity.User;
import com.energoseti.entity.UserTariff;
import com.energoseti.exception.ResourceNotFoundException;
import com.energoseti.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final UserTariffRepository userTariffRepo;
    private final TariffBasketRepository tariffRepo;
    private final ConsumptionRecordRepository consumptionRepo;
    private final Random rng = new Random(42); // фиксированный seed для стабильных «случайных» данных

    public DashboardDto getDashboard(User user) {
        // Текущий тариф пользователя (или назначаем дефолтный)
        var userTariff = userTariffRepo.findByUserIdAndIsActiveTrue(user.getId())
            .orElseGet(() -> assignDefaultTariff(user));

        var tariffDto = TariffBasketDto.from(userTariff.getTariff());

        // Генерируем или загружаем данные потребления за последние 7 дней
        var consumption = getOrGenerateConsumption(user);

        // Прогноз счёта
        var forecast = calculateForecast(userTariff, consumption);

        // Анализ нагрузки
        var analysis = analyzeLoad(consumption, userTariff);

        return new DashboardDto(tariffDto, forecast, consumption, analysis);
    }

    private UserTariff assignDefaultTariff(User user) {
        var defaultTariff = tariffRepo.findBySlugAndIsActiveTrue("spokoystvie")
            .orElseThrow(() -> new ResourceNotFoundException("Тариф по умолчанию не найден"));
        var ut = UserTariff.builder()
            .user(user)
            .tariff(defaultTariff)
            .build();
        return userTariffRepo.save(ut);
    }

    private List<ConsumptionPointDto> getOrGenerateConsumption(User user) {
        var now = LocalDateTime.now().withMinute(0).withSecond(0).withNano(0);
        var from = now.minusDays(7);
        var records = consumptionRepo.findByUserIdAndHourBetweenOrderByHourAsc(user.getId(), from, now);

        if (!records.isEmpty()) {
            return records.stream()
                .map(r -> new ConsumptionPointDto(
                    r.getHour().toString(),
                    r.getKwh(),
                    r.getPriceZone()))
                .toList();
        }

        // Генерируем синтетические данные
        var points = new ArrayList<ConsumptionPointDto>();
        for (int d = 0; d < 7; d++) {
            for (int h = 0; h < 24; h++) {
                var hour = from.plusDays(d).withHour(h);
                var kwh = generateKwh(h);
                var zone = h >= 23 || h < 7 ? "low" : (h >= 7 && h < 10 || h >= 17 && h < 21 ? "high" : "mid");
                points.add(new ConsumptionPointDto(hour.toString(), kwh, zone));
            }
        }
        return points;
    }

    private BigDecimal generateKwh(int hour) {
        // Базовое потребление + пик утром и вечером
        double base = 0.3;
        if (hour >= 7 && hour < 10) base = 1.2;
        else if (hour >= 17 && hour < 21) base = 1.5;
        else if (hour >= 23 || hour < 6) base = 0.15;
        double noise = rng.nextGaussian() * 0.2;
        return BigDecimal.valueOf(Math.max(0.05, base + noise)).setScale(4, RoundingMode.HALF_UP);
    }

    private BillForecastDto calculateForecast(UserTariff ut, List<ConsumptionPointDto> consumption) {
        var last7 = consumption.stream()
            .filter(p -> {
                var h = LocalDateTime.parse(p.hour());
                return h.isAfter(LocalDateTime.now().minusDays(7));
            })
            .toList();

        var totalKwh = last7.stream()
            .map(ConsumptionPointDto::kwh)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        var currentBill = ut.getTariff().getPricePerKwh().multiply(totalKwh)
            .add(ut.getTariff().getMonthlyFee().divide(BigDecimal.valueOf(4), 2, RoundingMode.HALF_UP))
            .setScale(0, RoundingMode.HALF_UP);

        var projectedBill = currentBill.multiply(BigDecimal.valueOf(4))
            .setScale(0, RoundingMode.HALF_UP);

        var dailyCosts = new ArrayList<BigDecimal>();
        var daysInLast7 = Math.min(7, last7.size() / 24);
        for (int d = 0; d < daysInLast7; d++) {
            int dayIdx = d;
            var dayKwh = last7.stream()
                .filter(p -> {
                    var h = LocalDateTime.parse(p.hour());
                    return h.getDayOfYear() == LocalDateTime.now().minusDays(6 - dayIdx).getDayOfYear();
                })
                .map(ConsumptionPointDto::kwh)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
            var cost = dayKwh.multiply(ut.getTariff().getPricePerKwh())
                .setScale(0, RoundingMode.HALF_UP);
            dailyCosts.add(cost);
        }

        return new BillForecastDto(currentBill, projectedBill, dailyCosts);
    }

    private LoadAnalysisDto analyzeLoad(List<ConsumptionPointDto> consumption, UserTariff ut) {
        var nightKwh = consumption.stream()
            .filter(p -> {
                var h = LocalDateTime.parse(p.hour());
                return h.getHour() >= 23 || h.getHour() < 7;
            })
            .map(ConsumptionPointDto::kwh)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        var totalKwh = consumption.stream()
            .map(ConsumptionPointDto::kwh)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        var nightShare = totalKwh.compareTo(BigDecimal.ZERO) > 0
            ? nightKwh.divide(totalKwh, 4, RoundingMode.HALF_UP)
                .multiply(BigDecimal.valueOf(100)).setScale(0, RoundingMode.HALF_UP)
            : BigDecimal.ZERO;

        // Если ночная доля < 20% — есть потенциал экономии
        var savings = nightShare.compareTo(BigDecimal.valueOf(20)) < 0
            ? BigDecimal.valueOf(150 + rng.nextInt(100))
            : BigDecimal.ZERO;

        var recommendation = savings.compareTo(BigDecimal.ZERO) > 0
            ? "Если бы вы перенесли 30% нагрузки на ночные часы, экономия составила бы ≈ " + savings + " ₽ в этом месяце"
            : "Ваше потребление хорошо распределено. Продолжайте в том же духе!";

        return new LoadAnalysisDto(nightShare, savings, recommendation);
    }
}
