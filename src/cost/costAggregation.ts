import type { Currency, UsageRecord } from "../types/usage";

export interface CostAggregateState {
  estimatedCost: number | null;
  estimatedCostCurrency: Currency | null;
  hasMissingPrice: boolean;
  hasMixedCurrencies: boolean;
}

export function createEmptyCostAggregate(): CostAggregateState {
  return {
    estimatedCost: 0,
    estimatedCostCurrency: null,
    hasMissingPrice: false,
    hasMixedCurrencies: false,
  };
}

function roundCost(value: number): number {
  return Number(value.toFixed(6));
}

export function addRecordCost(target: CostAggregateState, record: UsageRecord): void {
  if (!record.priceConfigured || record.estimatedCost == null || !record.estimatedCostCurrency) {
    target.hasMissingPrice = true;
    target.estimatedCost = null;
    target.estimatedCostCurrency = null;
    return;
  }

  if (target.hasMissingPrice || target.hasMixedCurrencies) {
    return;
  }

  if (!target.estimatedCostCurrency) {
    target.estimatedCostCurrency = record.estimatedCostCurrency;
    target.estimatedCost = roundCost(record.estimatedCost);
    return;
  }

  if (target.estimatedCostCurrency !== record.estimatedCostCurrency) {
    target.hasMixedCurrencies = true;
    target.estimatedCost = null;
    target.estimatedCostCurrency = null;
    return;
  }

  target.estimatedCost = roundCost((target.estimatedCost || 0) + record.estimatedCost);
}

export function finalizeCostAggregate(target: CostAggregateState): CostAggregateState {
  if (target.hasMissingPrice || target.hasMixedCurrencies) {
    return {
      estimatedCost: null,
      estimatedCostCurrency: null,
      hasMissingPrice: target.hasMissingPrice,
      hasMixedCurrencies: target.hasMixedCurrencies,
    };
  }

  return {
    estimatedCost: target.estimatedCost == null ? null : roundCost(target.estimatedCost),
    estimatedCostCurrency: target.estimatedCostCurrency,
    hasMissingPrice: false,
    hasMixedCurrencies: false,
  };
}
