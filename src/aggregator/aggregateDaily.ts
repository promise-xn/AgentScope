import { addRecordCost, createEmptyCostAggregate, finalizeCostAggregate } from "../cost/costAggregation";
import type { DailyAggregate, UsageRecord } from "../types/usage";

export function aggregateDaily(records: UsageRecord[]): DailyAggregate[] {
  const map = new Map<string, DailyAggregate>();

  for (const record of records) {
    const current =
      map.get(record.date) ??
      {
        date: record.date,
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
    map.set(record.date, current);
  }

  return Array.from(map.values())
    .map((item) => ({ ...item, ...finalizeCostAggregate(item) }))
    .sort((a, b) => a.date.localeCompare(b.date));
}
