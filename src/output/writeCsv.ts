import fs from "node:fs";
import path from "node:path";
import type { UsageRecord } from "../types/usage";

function escapeCsvCell(value: unknown): string {
  const text = value == null ? "" : String(value);
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, "\"\"")}"`;
  }
  return text;
}

export function writeCsv(outputDir: string, records: UsageRecord[]): string {
  const filePath = path.join(outputDir, "usage.csv");
  const header = [
    "provider",
    "sessionId",
    "requestId",
    "timestamp",
    "date",
    "model",
    "projectPath",
    "projectName",
    "inputTokens",
    "cachedInputTokens",
    "outputTokens",
    "reasoningTokens",
    "totalTokens",
    "estimatedCost",
    "estimatedCostCurrency",
    "priceConfigured",
    "sourceFile",
    "sourceLine",
    "rawType",
  ];
  const lines = [header.join(",")];

  for (const record of records) {
    lines.push(
      [
        record.provider,
        record.sessionId,
        record.requestId,
        record.timestamp,
        record.date,
        record.model,
        record.projectPath,
        record.projectName,
        record.inputTokens,
        record.cachedInputTokens,
        record.outputTokens,
        record.reasoningTokens,
        record.totalTokens,
        record.estimatedCost,
        record.estimatedCostCurrency,
        record.priceConfigured,
        record.sourceFile,
        record.sourceLine,
        record.rawType,
      ]
        .map(escapeCsvCell)
        .join(","),
    );
  }

  fs.writeFileSync(filePath, lines.join("\n"), "utf8");
  return filePath;
}
