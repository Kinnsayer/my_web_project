package com.energoseti.service;

import com.energoseti.dto.KnowledgeArticleDto;
import com.energoseti.exception.ResourceNotFoundException;
import com.energoseti.repository.KnowledgeArticleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class KnowledgeService {

    private final KnowledgeArticleRepository repository;

    public List<KnowledgeArticleDto> getArticles() {
        return repository.findByIsFaqFalseOrderByOrderIndexAsc().stream()
            .map(KnowledgeArticleDto::from)
            .toList();
    }

    public List<KnowledgeArticleDto> getFaq() {
        return repository.findByIsFaqTrueOrderByOrderIndexAsc().stream()
            .map(KnowledgeArticleDto::from)
            .toList();
    }

    public KnowledgeArticleDto getBySlug(String slug) {
        var article = repository.findBySlug(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Статья не найдена: " + slug));
        return KnowledgeArticleDto.from(article);
    }

    public List<KnowledgeArticleDto> search(String query) {
        if (query == null || query.isBlank()) {
            return List.of();
        }
        return repository.search(query.trim()).stream()
            .map(KnowledgeArticleDto::from)
            .toList();
    }

    public Map<String, Object> getSummary() {
        var categories = repository.findDistinctCategories();
        var articles = getArticles();
        var faq = getFaq();

        return Map.of(
            "categories", categories,
            "articles", articles,
            "faq", faq
        );
    }
}
