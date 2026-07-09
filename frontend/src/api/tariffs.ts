import apiClient from './client';
import type {
  TariffBasket,
  TariffCalculationRequest,
  TariffCalculationResponse,
} from '../types';

export const tariffApi = {
  getAll: () =>
    apiClient.get<TariffBasket[]>('/tariffs').then((r) => r.data),

  getBySlug: (slug: string) =>
    apiClient.get<TariffBasket>(`/tariffs/${slug}`).then((r) => r.data),

  calculate: (data: TariffCalculationRequest) =>
    apiClient
      .post<TariffCalculationResponse>('/tariffs/calculate', data)
      .then((r) => r.data),
};
