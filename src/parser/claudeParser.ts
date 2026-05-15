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

function inferProjectPathFromFile(filePath: string): string | undefined {
  const dirName = path.basename(path.dirname(filePath));
  if (!dirName) {
    return undefined;
  }

  if (/^[A-Za-z]--/.test(dirName)) {
    return dirName.replace("--", ":\\").replace(/-/g, "\\");
  }

  return dirName;
}

export function parseClaudeFile(filePath: string, fileContent: string): { records: UsageRecord[]; warnings: WarningRecord[] } {
  const warnings: WarningRecord[] = [];
  const records: UsageRecord[] = [];
  const lines = fileContent.split(/\r?\n/);

  let sessionId = path.basename(filePath, path.extname(filePath));
  let projectPath = inferProjectPathFromFile(filePath);
  let projectName = projectPath ? path.basename(projectPath) : path.basename(path.dirname(filePath));
  let currentModel: string | undefined;
  let sessionPreview: string | undefined;

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!line.trim()) {
      continue;
    }

    const parsed = safeJsonParse(line, "claude-code", filePath, index + 1, warnings);
    const root = asObject(parsed);
    if (!root) {
      continue;
    }

    const timestamp = normalizeTimestamp(root.timestamp);
    const rootType = pickFirstString(root.type);
    const promptId = pickFirstString(root.promptId, root.parentUuid, root.uuid);
    const cwd = pickFirstString(root.cwd);

    if (cwd) {
      projectPath = cwd;
      projectName = path.basename(cwd);
    }

    if (pickFirstString(root.sessionId)) {
      sessionId = pickFirstString(root.sessionId) ?? sessionId;
    }

    const message = asObject(root.message);
    const usage = asObject(message?.usage);
    const messageModel = pickFirstString(message?.model);
    if (rootType === "user") {
      const candidatePreview = findMeaningfulSessionPreview(message?.content);
      if (!sessionPreview && candidatePreview) {
        sessionPreview = candidatePreview;
      }
    }
    if (messageModel) {
      currentModel = messageModel;
    }

    if (!timestamp || !usage) {
      continue;
    }

    const inputTokens = toNumber(usage.input_tokens);
    const outputTokens = toNumber(usage.output_tokens);
    const cachedInputTokens =
      toNumber(usage.cache_read_input_tokens) +
      toNumber(asObject(usage.cache_creation)?.ephemeral_1h_input_tokens) +
      toNumber(asObject(usage.cache_creation)?.ephemeral_5m_input_tokens);
    const reasoningTokens =
      toNumber(usage.reasoning_output_tokens) +
      toNumber(usage.thinking_output_tokens) +
      toNumber(usage.reasoning_tokens);
    const totalTokens = inputTokens + cachedInputTokens + outputTokens + reasoningTokens;

    if (inputTokens === 0 && cachedInputTokens === 0 && outputTokens === 0 && reasoningTokens === 0) {
      continue;
    }

    records.push(
      makeBaseRecord({
        provider: "claude-code",
        sourceFile: filePath,
        sourceLine: index + 1,
        timestamp,
        rawType: rootType,
        sessionId,
        requestId: promptId,
        sessionPreview,
        model: messageModel ?? currentModel,
        projectPath,
        projectName,
        inputTokens,
        cachedInputTokens,
        outputTokens,
        reasoningTokens,
        totalTokens,
      }),
    );
  }

  return { records, warnings };
}
