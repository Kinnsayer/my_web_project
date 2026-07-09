import apiClient from './client';
import type {
  DashboardDto,
  ConsumptionPointDto,
  MeterReadingDto,
  MeterReadingRequest,
} from '../types';

export const dashboardApi = {
  getDashboard: () =>
    apiClient.get<DashboardDto>('/dashboard').then((r) => r.data),
};

export const consumptionApi = {
  getData: (period: 'day' | 'week' | 'month' = 'week') =>
    apiClient
      .get<ConsumptionPointDto[]>('/consumption', { params: { period } })
      .then((r) => r.data),
};

export const meterApi = {
  getHistory: () =>
    apiClient.get<MeterReadingDto[]>('/meters').then((r) => r.data),

  getLast: () =>
    apiClient.get<MeterReadingDto | null>('/meters/last').then((r) => r.data),

  submit: (data: MeterReadingRequest) =>
    apiClient.post<MeterReadingDto>('/meters', data).then((r) => r.data),
};
