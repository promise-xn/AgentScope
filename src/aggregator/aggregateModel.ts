import { addRecordCost, createEmptyCostAggregate, finalizeCostAggregate } from "../cost/costAggregation";
import type { ModelAggregate, UsageRecord } from "../types/usage";

export function aggregateModel(records: UsageRecord[]): ModelAggregate[] {
  const map = new Map<string, ModelAggregate>();

  for (const record of records) {
    const key = record.model || "(unknown)";
    const current =
      map.get(key) ??
      {
        model: key,
        date: "",
        inputTokens: 0,
        cachedInputTokens: 0,
        outputTokens: 0,
        reasoningTokens: 0,
        totalTokens: 0,
        ...createEmptyCostAggregate(),
        requests: 0,
      };

    current.inputTokens += record.inputTokens;
    current.cachedInputTokens += record.cachedInputTokens;
    current.outputTokens += record.outputTokens;
    current.reasoningTokens += record.reasoningTokens;
    current.totalTokens += record.totalTokens;
    addRecordCost(current, record);
    current.requests += 1;
    map.set(key, current);
  }

  return Array.from(map.values())
    .map((item) => ({ ...item, ...finalizeCostAggregate(item) }))
    .sort((a, b) => b.totalTokens - a.totalTokens);
}
