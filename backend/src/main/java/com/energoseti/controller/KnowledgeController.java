package com.energoseti.controller;

import com.energoseti.dto.KnowledgeArticleDto;
import com.energoseti.service.KnowledgeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/knowledge")
@RequiredArgsConstructor
@Tag(name = "База знаний", description = "Статьи, FAQ и поиск")
public class KnowledgeController {

    private final KnowledgeService service;

    @GetMapping
    @Operation(summary = "Получить сводку: категории, статьи, FAQ")
    public ResponseEntity<Map<String, Object>> getSummary() {
        return ResponseEntity.ok(service.getSummary());
    }

    @GetMapping("/articles")
    @Operation(summary = "Список всех статей")
    public ResponseEntity<List<KnowledgeArticleDto>> getArticles() {
        return ResponseEntity.ok(service.getArticles());
    }

    @GetMapping("/faq")
    @Operation(summary = "Список вопросов FAQ")
    public ResponseEntity<List<KnowledgeArticleDto>> getFaq() {
        return ResponseEntity.ok(service.getFaq());
    }

    @GetMapping("/search")
    @Operation(summary = "Полнотекстовый поиск по статьям и FAQ")
    public ResponseEntity<List<KnowledgeArticleDto>> search(@RequestParam String q) {
        return ResponseEntity.ok(service.search(q));
    }

    @GetMapping("/{slug}")
    @Operation(summary = "Конкретная статья или вопрос по slug")
    public ResponseEntity<KnowledgeArticleDto> getBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(service.getBySlug(slug));
    }
}
