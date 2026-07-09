import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { knowledgeApi } from "../api/knowledge";
import type { KnowledgeArticleDto } from "../types";
import styles from "./Knowledge.module.css";

const CATEGORY_ICONS: Record<string, string> = {
  "Подключение и смена тарифа": "🔌",
  "Как оплатить и передать показания": "💳",
  "Почему изменился счёт?": "📈",
};

function Knowledge() {
  const [articles, setArticles] = useState<KnowledgeArticleDto[]>([]);
  const [faq, setFaq] = useState<KnowledgeArticleDto[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState<
    KnowledgeArticleDto[] | null
  >(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  useEffect(() => {
    knowledgeApi.getSummary().then((data) => {
      setCategories(data.categories);
      setArticles(data.articles);
      setFaq(data.faq);
    });
  }, []);

  const doSearch = useCallback(async () => {
    if (search.trim().length < 2) {
      setSearchResults(null);
      return;
    }
    const res = await knowledgeApi.search(search.trim());
    setSearchResults(res);
  }, [search]);

  useEffect(() => {
    const t = setTimeout(doSearch, 300);
    return () => clearTimeout(t);
  }, [doSearch]);

  return (
    <div className={styles.root}>
      {/* Поиск */}
      <div className={styles.searchBar}>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Поиск по базе знаний..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {searchResults ? (
        <div className={styles.searchResults}>
          <h3>Результаты поиска ({searchResults.length})</h3>
          {searchResults.length === 0 && <p>Ничего не найдено</p>}
          {searchResults.map((a) => (
            <Link
              key={a.id}
              to={`/knowledge/${a.slug}`}
              className={styles.resultItem}
            >
              <span className={styles.resultCat}>{a.category}</span>
              {a.title}
            </Link>
          ))}
        </div>
      ) : (
        <>
          {/* Категории */}
          <div className={styles.categoriesGrid}>
            {categories.map((cat) => {
              const firstArticle = articles.find((a) => a.category === cat);
              return (
                <Link
                  key={cat}
                  to={
                    firstArticle
                      ? `/knowledge/${firstArticle.slug}`
                      : "/knowledge"
                  }
                  className={styles.catCard}
                >
                  <span className={styles.catIcon}>
                    {CATEGORY_ICONS[cat] ?? "📄"}
                  </span>
                  <h3>{cat}</h3>
                </Link>
              );
            })}
          </div>

          {/* Статьи */}
          <section className={styles.section}>
            <h2>Статьи</h2>
            <div className={styles.articleGrid}>
              {articles.map((a) => (
                <Link
                  key={a.id}
                  to={`/knowledge/${a.slug}`}
                  className={styles.articleCard}
                >
                  <span className={styles.articleCat}>{a.category}</span>
                  <h4>{a.title}</h4>
                  <p>{a.content.slice(0, 100)}...</p>
                </Link>
              ))}
            </div>
          </section>

          {/* FAQ аккордеон */}
          <section className={styles.section}>
            <h2>Частые вопросы</h2>
            <div className={styles.faq}>
              {faq.map((q) => (
                <div key={q.id} className={styles.faqItem}>
                  <button
                    className={styles.faqQ}
                    onClick={() =>
                      setExpandedFaq(expandedFaq === q.id ? null : q.id)
                    }
                  >
                    <span>{expandedFaq === q.id ? "−" : "+"}</span>
                    {q.title}
                  </button>
                  {expandedFaq === q.id && (
                    <div className={styles.faqA}>{q.content}</div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default Knowledge;
