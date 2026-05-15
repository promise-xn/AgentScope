import { addRecordCost, createEmptyCostAggregate, finalizeCostAggregate } from "../cost/costAggregation";
import type { ProjectAggregate, UsageRecord } from "../types/usage";

export function aggregateProject(records: UsageRecord[]): ProjectAggregate[] {
  const map = new Map<string, ProjectAggregate>();

  for (const record of records) {
    const key = record.projectPath || record.projectName || "(unknown)";
    const current =
      map.get(key) ??
      {
        projectName: record.projectName || "(unknown)",
        projectPath: record.projectPath,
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
