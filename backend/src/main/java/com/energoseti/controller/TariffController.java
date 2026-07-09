package com.energoseti.controller;

import com.energoseti.dto.*;
import com.energoseti.service.TariffService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tariffs")
@RequiredArgsConstructor
@Tag(name = "Тарифные корзины", description = "Каталог, сравнение и калькулятор")
public class TariffController {

    private final TariffService tariffService;

    @GetMapping
    @Operation(summary = "Получить список всех активных корзин")
    public ResponseEntity<List<TariffBasketDto>> getAll() {
        return ResponseEntity.ok(tariffService.getAll());
    }

    @GetMapping("/{slug}")
    @Operation(summary = "Детальная информация о корзине по slug")
    public ResponseEntity<TariffBasketDto> getBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(tariffService.getBySlug(slug));
    }

    @PostMapping("/calculate")
    @Operation(summary = "Калькулятор: подобрать корзину по потреблению и желаемому платежу")
    public ResponseEntity<TariffCalculationResponse> calculate(
        @Valid @RequestBody TariffCalculationRequest request
    ) {
        return ResponseEntity.ok(tariffService.calculate(request));
    }
}
