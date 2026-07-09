package com.energoseti.repository;

import com.energoseti.entity.KnowledgeArticle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface KnowledgeArticleRepository extends JpaRepository<KnowledgeArticle, Long> {

    List<KnowledgeArticle> findByIsFaqFalseOrderByOrderIndexAsc();

    List<KnowledgeArticle> findByIsFaqTrueOrderByOrderIndexAsc();

    Optional<KnowledgeArticle> findBySlug(String slug);

    @Query("SELECT a FROM KnowledgeArticle a WHERE LOWER(a.title) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(a.content) LIKE LOWER(CONCAT('%', :query, '%'))")
    List<KnowledgeArticle> search(String query);

    @Query("SELECT DISTINCT a.category FROM KnowledgeArticle a ORDER BY a.category")
    List<String> findDistinctCategories();
}
