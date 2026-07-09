package com.energoseti.dto;

import com.energoseti.entity.KnowledgeArticle;

public record KnowledgeArticleDto(
    Long id,
    String category,
    String title,
    String slug,
    String content,
    int orderIndex,
    boolean isFaq
) {
    public static KnowledgeArticleDto from(KnowledgeArticle entity) {
        return new KnowledgeArticleDto(
            entity.getId(),
            entity.getCategory(),
            entity.getTitle(),
            entity.getSlug(),
            entity.getContent(),
            entity.getOrderIndex(),
            entity.isFaq()
        );
    }
}
