package com.energoseti.controller;

import com.energoseti.dto.FeedbackRequest;
import com.energoseti.service.ContactService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/contacts")
@RequiredArgsConstructor
@Tag(name = "Контакты", description = "Обратная связь")
public class ContactController {

    private final ContactService contactService;

    @PostMapping("/feedback")
    @Operation(summary = "Отправить сообщение через форму обратной связи")
    public ResponseEntity<Map<String, String>> sendFeedback(@Valid @RequestBody FeedbackRequest request) {
        contactService.sendFeedback(request);
        return ResponseEntity.ok(Map.of("message", "Сообщение отправлено. Ответ придёт на почту в течение 1-2 рабочих дней."));
    }
}
