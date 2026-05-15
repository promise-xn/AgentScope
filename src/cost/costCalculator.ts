import type { PricingConfig, PricingEntry, ScanPaths, UsageRecord } from "../types/usage";

function roundCost(value: number): number {
  return Number(value.toFixed(6));
}

type ConfiguredPricingEntry = PricingEntry & {
  inputPricePer1M: number;
  cachedInputPricePer1M: number;
  outputPricePer1M: number;
  reasoningPricePer1M: number;
};

function hasConfiguredPrice(entry: PricingEntry | null): entry is ConfiguredPricingEntry {
  return Boolean(
    entry &&
      entry.inputPricePer1M != null &&
      entry.cachedInputPricePer1M != null &&
      entry.outputPricePer1M != null &&
      entry.reasoningPricePer1M != null,
  );
}

function findPrice(config: PricingConfig, model?: string): PricingEntry | null {
  if (!model) {
    return null;
  }

  const normalized = model.trim().toLowerCase();
  if (!normalized) {
    return null;
  }

  return (
    config.entries.find((entry) => entry.modelName.trim().toLowerCase() === normalized) ||
    null
  );
}

export function estimateCost(record: UsageRecord, pricing: PricingConfig): UsageRecord {
  const entry = findPrice(pricing, record.model);
  if (!hasConfiguredPrice(entry)) {
    return {
      ...record,
      estimatedCost: null,
      estimatedCostCurrency: null,
      priceConfigured: false,
    };
  }

  const amount =
    (record.inputTokens / 1_000_000) * entry.inputPricePer1M +
    (record.cachedInputTokens / 1_000_000) * entry.cachedInputPricePer1M +
    (record.outputTokens / 1_000_000) * entry.outputPricePer1M +
    (record.reasoningTokens / 1_000_000) * entry.reasoningPricePer1M;

  return {
    ...record,
    estimatedCost: roundCost(amount),
    estimatedCostCurrency: entry.currency,
    priceConfigured: true,
  };
}

export function applyEstimatedCosts(records: UsageRecord[], pricing: PricingConfig): UsageRecord[] {
  return records.map((record) => estimateCost(record, pricing));
}

export function getPricingDisclaimer(pricing: PricingConfig): string {
  return pricing.comment || "Estimated prices only. This is not an official bill.";
}
