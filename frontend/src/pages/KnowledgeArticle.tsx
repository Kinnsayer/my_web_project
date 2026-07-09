import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { knowledgeApi } from "../api/knowledge";
import type { KnowledgeArticleDto } from "../types";
import styles from "./KnowledgeArticle.module.css";

function KnowledgeArticle() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<KnowledgeArticleDto | null>(null);

  useEffect(() => {
    if (slug) {
      knowledgeApi
        .getArticle(slug)
        .then(setArticle)
        .catch(() => {});
    }
  }, [slug]);

  if (!article) return <div className={styles.loading}>Загрузка...</div>;

  // Простой рендерер: \n → <br/>, списки, жирный текст
  const renderContent = (text: string) => {
    // Заменяем литеральные \n из БД на настоящие переносы строк
    const clean = text.replace(/\\n/g, "\n");
    return (
      clean
        .split("\n")
        .map((line) => {
          const trimmed = line.trim();
          if (!trimmed) return "<br/>";
          // Нумерованный список: "1. текст" → <li>
          if (/^\d+\.\s/.test(trimmed)) {
            return `<li>${trimmed.replace(/^\d+\.\s/, "")}</li>`;
          }
          // Маркированный список: "- текст"
          if (/^[-•]\s/.test(trimmed)) {
            return `<li>${trimmed.replace(/^[-•]\s/, "")}</li>`;
          }
          // Таблица: оборачиваем ряды
          if (trimmed.startsWith("|")) {
            const cells = trimmed.split("|").filter((c) => c.trim());
            const isHeader = cells.every((c) => /^[-:\s]+$/.test(c.trim()));
            if (isHeader) return "";
            const tag = line.includes("---") ? "" : "td";
            return `<tr>${cells.map((c) => `<${tag}>${c.trim()}</${tag}>`).join("")}</tr>`;
          }
          // Жирный текст: **текст**
          let html = trimmed.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
          return `<p>${html}</p>`;
        })
        .join("")
        // Оборачиваем последовательные <li> в <ol>
        .replace(/((?:<li>.*?<\/li>)+)/g, "<ol>$1</ol>")
        // Оборачиваем последовательные <tr> в <table>
        .replace(/((?:<tr>.*?<\/tr>)+)/g, "<table>$1</table>")
    );
  };

  return (
    <div className={styles.root}>
      <Link to="/knowledge" className={styles.back}>
        ← Назад к базе знаний
      </Link>
      <span className={styles.cat}>{article.category}</span>
      <h1>{article.title}</h1>
      <div
        className={styles.content}
        dangerouslySetInnerHTML={{
          __html: renderContent(article.content),
        }}
      />
    </div>
  );
}

export default KnowledgeArticle;
