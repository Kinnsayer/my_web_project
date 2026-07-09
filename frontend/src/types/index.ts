/**
 * Общие типы, синхронизированные с DTO backend.
 */

// ── Auth ──────────────────────────────────────────────────

export interface RegisterRequest {
  email: string;
  password: string;
  phone?: string;
  fullName?: string;
  address?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface UserDto {
  id: number;
  email: string;
  phone: string | null;
  fullName: string | null;
  address: string | null;
  createdAt: string;
}

export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  user: UserDto;
}

export interface UpdateUserRequest {
  phone?: string;
  fullName?: string;
  address?: string;
}

// ── Tariffs ───────────────────────────────────────────────

export interface TariffBasket {
  id: number;
  name: string;
  slug: string;
  description: string;
  pricePerKwh: number;
  monthlyFee: number;
  features: Record<string, string>;
}

export interface TariffCalculationRequest {
  consumptionKwh: number;
  desiredPaymentRub?: number;
}

export interface TariffCalculationResponse {
  recommendedBasket: TariffBasket;
  estimatedBillMin: number;
  estimatedBillMax: number;
  alternatives: TariffBasket[];
}

// ── Dashboard / LK ────────────────────────────────────────

export interface BillForecastDto {
  currentBill: number;
  projectedBill: number;
  dailyCostsLast7Days: number[];
}

export interface ConsumptionPointDto {
  hour: string;
  kwh: number;
  priceZone: string;
}

export interface LoadAnalysisDto {
  nightSharePercent: number;
  potentialSavings: number;
  recommendation: string;
}

export interface DashboardDto {
  currentTariff: TariffBasket;
  billForecast: BillForecastDto;
  consumptionLast7Days: ConsumptionPointDto[];
  loadAnalysis: LoadAnalysisDto;
}

export interface MeterReadingDto {
  id: number;
  value: number;
  submittedAt: string;
}

export interface MeterReadingRequest {
  value: number;
}

// ── Knowledge ─────────────────────────────────────────────

export interface KnowledgeArticleDto {
  id: number;
  category: string;
  title: string;
  slug: string;
  content: string;
  orderIndex: number;
  isFaq: boolean;
}

// ── Health ────────────────────────────────────────────────

export interface HealthStatus {
  status: string;
  service: string;
  timestamp: string;
}
