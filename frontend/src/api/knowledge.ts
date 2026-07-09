import apiClient from './client';
import type { KnowledgeArticleDto } from '../types';

export const knowledgeApi = {
  getSummary: () =>
    apiClient
      .get<{
        categories: string[];
        articles: KnowledgeArticleDto[];
        faq: KnowledgeArticleDto[];
      }>('/knowledge')
      .then((r) => r.data),

  getArticle: (slug: string) =>
    apiClient
      .get<KnowledgeArticleDto>(`/knowledge/${slug}`)
      .then((r) => r.data),

  search: (q: string) =>
    apiClient
      .get<KnowledgeArticleDto[]>('/knowledge/search', { params: { q } })
      .then((r) => r.data),
};

export const contactApi = {
  sendFeedback: (data: { subject: string; message: string; email: string }) =>
    apiClient
      .post<{ message: string }>('/contacts/feedback', data)
      .then((r) => r.data),
};
