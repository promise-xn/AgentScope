import path from "node:path";
import {
  findMeaningfulSessionPreview,
  makeBaseRecord,
  normalizeTimestamp,
  pickFirstString,
  safeJsonParse,
  toNumber,
} from "./common";
import type { UsageRecord, WarningRecord } from "../types/usage";

type JsonObject = Record<string, unknown>;

function asObject(value: unknown): JsonObject | null {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as JsonObject;
  }
  return null;
}

export function parseCodexFile(filePath: string, fileContent: string): { records: UsageRecord[]; warnings: WarningRecord[] } {
  const warnings: WarningRecord[] = [];
  const records: UsageRecord[] = [];
  const lines = fileContent.split(/\r?\n/);

  let sessionId = path.basename(filePath, path.extname(filePath));
  let projectPath: string | undefined;
  let projectName: string | undefined;
  let currentModel: string | undefined;
  let sessionPreview: string | undefined;
  let previousUsageSignature: string | undefined;

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!line.trim()) {
      continue;
    }

    const parsed = safeJsonParse(line, "codex", filePath, index + 1, warnings);
    const root = asObject(parsed);
    if (!root) {
      continue;
    }

    const rootType = pickFirstString(root.type);
    const payload = asObject(root.payload);
    const payloadType = pickFirstString(payload?.type);

    if (rootType === "session_meta" && payload) {
      sessionId = pickFirstString(payload.id) ?? sessionId;
      projectPath = pickFirstString(payload.cwd) ?? projectPath;
      projectName = projectPath ? path.basename(projectPath) : projectName;
      currentModel =
        pickFirstString(payload.model, payload["default_model"], payload["model_name"]) ?? currentModel;
      continue;
    }

    if (rootType === "turn_context" && payload) {
      projectPath = pickFirstString(payload.cwd) ?? projectPath;
      projectName = projectPath ? path.basename(projectPath) : projectName;
      currentModel = pickFirstString(payload.model) ?? currentModel;
      continue;
    }

    if (rootType === "response_item" && payload && payload.type === "message") {
      const role = pickFirstString(payload.role);
      if (role === "user") {
        const candidatePreview = findMeaningfulSessionPreview(payload.content);
        if (!sessionPreview && candidatePreview) {
          sessionPreview = candidatePreview;
        }
      }
      if (role === "assistant") {
        currentModel = pickFirstString(payload.model) ?? currentModel;
      }
    }

    if (rootType !== "event_msg" || !payload || payloadType !== "token_count") {
      continue;
    }

    const timestamp = normalizeTimestamp(root.timestamp);
    if (!timestamp) {
      warnings.push({
        provider: "codex",
        sourceFile: filePath,
        line: index + 1,
        message: "Skipped token_count event without a valid timestamp.",
      });
      continue;
    }

    const info = asObject(payload.info);
    const totalUsage = asObject(info?.total_token_usage);
    const lastUsage = asObject(info?.last_token_usage);
    const usage = lastUsage ?? totalUsage;

    if (!usage) {
      warnings.push({
        provider: "codex",
        sourceFile: filePath,
        line: index + 1,
        message: "Skipped token_count event without usage payload.",
      });
      continue;
    }

    const modelFromContext = pickFirstString(
      payload.model,
      info?.model,
      currentModel,
      root.model,
    );
    const requestId = pickFirstString(root.request_id, payload.request_id, payload.turn_id);
    const usageSignature = [
      requestId || "",
      toNumber(usage.input_tokens),
      toNumber(usage.cached_input_tokens),
      toNumber(usage.output_tokens),
      toNumber(usage.reasoning_output_tokens),
      toNumber(usage.total_tokens),
    ].join("|");

    if (usageSignature === previousUsageSignature) {
      continue;
    }

    previousUsageSignature = usageSignature;

    records.push(
      makeBaseRecord({
        provider: "codex",
        sourceFile: filePath,
        sourceLine: index + 1,
        timestamp,
        rawType: payloadType,
        sessionId,
        requestId,
        sessionPreview,
        model: modelFromContext,
        projectPath,
        projectName,
        inputTokens: toNumber(usage.input_tokens),
        cachedInputTokens: toNumber(usage.cached_input_tokens),
        outputTokens: toNumber(usage.output_tokens),
        reasoningTokens: toNumber(usage.reasoning_output_tokens),
        totalTokens: toNumber(usage.total_tokens),
      }),
    );
  }

  return { records, warnings };
}
