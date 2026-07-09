package com.energoseti.controller;

import com.energoseti.dto.ConsumptionPointDto;
import com.energoseti.entity.User;
import com.energoseti.service.ConsumptionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/consumption")
@RequiredArgsConstructor
@Tag(name = "Потребление", description = "Данные о почасовом потреблении")
public class ConsumptionController {

    private final ConsumptionService consumptionService;

    @GetMapping
    @Operation(summary = "Почасовые данные потребления за период (day/week/month)")
    public ResponseEntity<List<ConsumptionPointDto>> getConsumption(
        @AuthenticationPrincipal User user,
        @RequestParam(defaultValue = "week") String period
    ) {
        return ResponseEntity.ok(consumptionService.getConsumption(user, period));
    }
}
