package com.energoseti.controller;

import com.energoseti.dto.MeterReadingDto;
import com.energoseti.dto.MeterReadingRequest;
import com.energoseti.entity.User;
import com.energoseti.service.MeterService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/meters")
@RequiredArgsConstructor
@Tag(name = "Показания", description = "Передача и история показаний счётчика")
public class MeterController {

    private final MeterService meterService;

    @GetMapping
    @Operation(summary = "История переданных показаний")
    public ResponseEntity<List<MeterReadingDto>> getHistory(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(meterService.getHistory(user));
    }

    @GetMapping("/last")
    @Operation(summary = "Последнее переданное показание")
    public ResponseEntity<MeterReadingDto> getLast(@AuthenticationPrincipal User user) {
        var last = meterService.getLast(user);
        return last != null ? ResponseEntity.ok(last) : ResponseEntity.noContent().build();
    }

    @PostMapping
    @Operation(summary = "Передать показания счётчика")
    public ResponseEntity<MeterReadingDto> submit(
        @AuthenticationPrincipal User user,
        @Valid @RequestBody MeterReadingRequest request
    ) {
        var reading = meterService.submit(user, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(reading);
    }
}
