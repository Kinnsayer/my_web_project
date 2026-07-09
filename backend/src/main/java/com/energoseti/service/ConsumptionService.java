package com.energoseti.service;

import com.energoseti.dto.ConsumptionPointDto;
import com.energoseti.entity.User;
import com.energoseti.repository.ConsumptionRecordRepository;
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
public class ConsumptionService {

    private final ConsumptionRecordRepository consumptionRepo;
    private final Random rng = new Random(42);

    public List<ConsumptionPointDto> getConsumption(User user, String period) {
        var now = LocalDateTime.now().withMinute(0).withSecond(0).withNano(0);
        var from = switch (period != null ? period : "week") {
            case "day" -> now.minusHours(24);
            case "month" -> now.minusDays(30);
            default -> now.minusDays(7);
        };

        var records = consumptionRepo.findByUserIdAndHourBetweenOrderByHourAsc(user.getId(), from, now);

        if (!records.isEmpty()) {
            return records.stream()
                .map(r -> new ConsumptionPointDto(
                    r.getHour().toString(),
                    r.getKwh(),
                    r.getPriceZone()))
                .toList();
        }

        // Синтетические данные для демо
        var points = new ArrayList<ConsumptionPointDto>();
        long hours = java.time.Duration.between(from, now).toHours();
        for (int i = 0; i < hours; i++) {
            var hour = from.plusHours(i);
            var h = hour.getHour();
            double base = 0.3;
            if (h >= 7 && h < 10) base = 1.2;
            else if (h >= 17 && h < 21) base = 1.5;
            else if (h >= 23 || h < 6) base = 0.15;
            double noise = rng.nextGaussian() * 0.2;
            var kwh = BigDecimal.valueOf(Math.max(0.05, base + noise)).setScale(4, RoundingMode.HALF_UP);
            var zone = h >= 23 || h < 7 ? "low" : (h >= 7 && h < 10 || h >= 17 && h < 21 ? "high" : "mid");
            points.add(new ConsumptionPointDto(hour.toString(), kwh, zone));
        }
        return points;
    }
}
