export type Provider = "codex" | "claude-code";
export type Currency = "USD" | "CNY";
export type PricingSourceType = "official" | "user-custom" | "estimated";

export interface UsageRecord {
  provider: Provider;
  sessionId?: string;
  requestId?: string;
  sessionPreview?: string;
  timestamp: string;
  date: string;
  model?: string;
  projectPath?: string;
  projectName?: string;
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  reasoningTokens: number;
  totalTokens: number;
  estimatedCost: number | null;
  estimatedCostCurrency: Currency | null;
  priceConfigured: boolean;
  sourceFile: string;
  sourceLine?: number;
  rawType?: string;
}

export interface WarningRecord {
  provider: Provider | "system";
  sourceFile: string;
  line?: number;
  message: string;
}

export interface DailyAggregate {
  date: string;
  inputTokens: number;
  cachedInputTokens: number;
  outputTokens: number;
  reasoningTokens: number;
  totalTokens: number;
  estimatedCost: number | null;
  estimatedCostCurrency: Currency | null;
  hasMissingPrice: boolean;
  hasMixedCurrencies: boolean;
  requests: number;
}

export interface ModelAggregate extends DailyAggregate {
  model: string;
}

export interface ProjectAggregate extends DailyAggregate {
  projectName: string;
  projectPath?: string;
}

export interface SessionAggregate extends DailyAggregate {
  provider: Provider;
  sessionId: string;
  sessionPreview?: string;
  model?: string;
  projectName?: string;
  projectPath?: string;
  startAt: string;
  endAt: string;
}

export interface DashboardSummary {
  generatedAt: string;
  totalRecords: number;
  totalSessions: number;
  totalProjects: number;
  totalInputTokens: number;
  totalCachedInputTokens: number;
  totalOutputTokens: number;
  totalReasoningTokens: number;
  totalTokens: number;
  totalEstimatedCost: number | null;
  totalEstimatedCostCurrency: Currency | null;
  hasMissingPrice: boolean;
  hasMixedCurrencies: boolean;
  unpricedModels: string[];
  estimatedCostDisclaimer: string;
  providers: Record<Provider, number>;
}

export interface DashboardData {
  generatedAt: string;
  summary: DashboardSummary;
  daily: DailyAggregate[];
  models: ModelAggregate[];
  projects: ProjectAggregate[];
  sessions: SessionAggregate[];
  warnings: WarningRecord[];
}

export interface ScanCacheEntry {
  path: string;
  size: number;
  mtimeMs: number;
  records: UsageRecord[];
  warnings: WarningRecord[];
}

export interface ScanCache {
  version: number;
  files: Record<string, ScanCacheEntry>;
}

export interface ScanResult {
  records: UsageRecord[];
  warnings: WarningRecord[];
  processedFiles: number;
  cacheHits: number;
}

export interface ScanPaths {
  codexSessions: string;
  claudeProjects: string;
  generatedDir: string;
  cacheFile: string;
  pricingFile: string;
  defaultPricingTemplateFile: string;
}

export interface PricingEntry {
  provider: string;
  modelName: string;
  currency: Currency;
  inputPricePer1M: number | null;
  cachedInputPricePer1M: number | null;
  outputPricePer1M: number | null;
  reasoningPricePer1M: number | null;
  pricingUrl: string;
  sourceType: PricingSourceType;
  updatedAt: string;
  notes?: string;
}

export interface PricingConfig {
  comment?: string;
  entries: PricingEntry[];
}
