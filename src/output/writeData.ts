import fs from "node:fs";
import path from "node:path";
import { aggregateDaily } from "../aggregator/aggregateDaily";
import { aggregateModel } from "../aggregator/aggregateModel";
import { aggregateProject } from "../aggregator/aggregateProject";
import { aggregateSession } from "../aggregator/aggregateSession";
import { addRecordCost, createEmptyCostAggregate, finalizeCostAggregate } from "../cost/costAggregation";
import { getPricingDisclaimer } from "../cost/costCalculator";
import type { DashboardData, DashboardSummary, PricingConfig, UsageRecord, WarningRecord } from "../types/usage";

function makeSummary(records: UsageRecord[], pricing: PricingConfig): DashboardSummary {
  const providers = {
    codex: 0,
    "claude-code": 0,
  };

  let totalInputTokens = 0;
  let totalCachedInputTokens = 0;
  let totalOutputTokens = 0;
  let totalReasoningTokens = 0;
  let totalTokens = 0;
  const costState = createEmptyCostAggregate();
  const unpricedModels = new Set<string>();

  for (const record of records) {
    providers[record.provider] += 1;
    totalInputTokens += record.inputTokens;
    totalCachedInputTokens += record.cachedInputTokens;
    totalOutputTokens += record.outputTokens;
    totalReasoningTokens += record.reasoningTokens;
    totalTokens += record.totalTokens;
    addRecordCost(costState, record);
    if (!record.priceConfigured) {
      unpricedModels.add(record.model || "(unknown)");
    }
  }

  const totalSessions = new Set(records.map((record) => `${record.provider}:${record.sessionId || ""}`)).size;
  const totalProjects = new Set(records.map((record) => record.projectPath || record.projectName || "")).size;

  const finalizedCost = finalizeCostAggregate(costState);

  return {
    generatedAt: new Date().toISOString(),
    totalRecords: records.length,
    totalSessions,
    totalProjects,
    totalInputTokens,
    totalCachedInputTokens,
    totalOutputTokens,
    totalReasoningTokens,
    totalTokens,
    totalEstimatedCost: finalizedCost.estimatedCost,
    totalEstimatedCostCurrency: finalizedCost.estimatedCostCurrency,
    hasMissingPrice: finalizedCost.hasMissingPrice,
    hasMixedCurrencies: finalizedCost.hasMixedCurrencies,
    unpricedModels: Array.from(unpricedModels).sort((a, b) => a.localeCompare(b)),
    estimatedCostDisclaimer: getPricingDisclaimer(pricing),
    providers,
  };
}

export function buildDashboardData(
  records: UsageRecord[],
  warnings: WarningRecord[],
  pricing: PricingConfig,
): DashboardData {
  return {
    generatedAt: new Date().toISOString(),
    summary: makeSummary(records, pricing),
    daily: aggregateDaily(records),
    models: aggregateModel(records),
    projects: aggregateProject(records),
    sessions: aggregateSession(records),
    warnings,
  };
}

export function writeDataFiles(outputDir: string, data: DashboardData, rawRecords: UsageRecord[]): {
  dataJsPath: string;
  dataRawJsPath: string;
} {
  const dataJsPath = path.join(outputDir, "data.js");
  const dataRawJsPath = path.join(outputDir, "data.raw.js");

  fs.writeFileSync(
    dataJsPath,
    `window.AI_USAGE_DASHBOARD = ${JSON.stringify(data, null, 2)};\n`,
    "utf8",
  );
  fs.writeFileSync(
    dataRawJsPath,
    `window.AI_USAGE_RAW = ${JSON.stringify(rawRecords, null, 2)};\n`,
    "utf8",
  );

  return { dataJsPath, dataRawJsPath };
}
