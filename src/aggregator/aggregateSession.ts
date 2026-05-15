import { addRecordCost, createEmptyCostAggregate, finalizeCostAggregate } from "../cost/costAggregation";
import type { SessionAggregate, UsageRecord } from "../types/usage";

export function aggregateSession(records: UsageRecord[]): SessionAggregate[] {
  const map = new Map<string, SessionAggregate>();

  for (const record of records) {
    const key = `${record.provider}:${record.sessionId || "(unknown)"}`;
    const current =
      map.get(key) ??
      {
        provider: record.provider,
        sessionId: record.sessionId || "(unknown)",
        model: record.model,
        projectName: record.projectName,
        projectPath: record.projectPath,
        startAt: record.timestamp,
        endAt: record.timestamp,
        date: "",
        inputTokens: 0,
        cachedInputTokens: 0,
        outputTokens: 0,
        reasoningTokens: 0,
        totalTokens: 0,
        ...createEmptyCostAggregate(),
        requests: 0,
      };

    current.startAt = current.startAt < record.timestamp ? current.startAt : record.timestamp;
    current.endAt = current.endAt > record.timestamp ? current.endAt : record.timestamp;
    current.model = current.model || record.model;
    current.projectName = current.projectName || record.projectName;
    current.projectPath = current.projectPath || record.projectPath;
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
    .sort((a, b) => b.endAt.localeCompare(a.endAt));
}
