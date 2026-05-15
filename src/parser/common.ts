import path from "node:path";
import dayjs from "dayjs";
import type { UsageRecord, WarningRecord } from "../types/usage";

export function safeJsonParse(
  line: string,
  provider: "codex" | "claude-code",
  sourceFile: string,
  sourceLine: number,
  warnings: WarningRecord[],
): unknown | null {
  try {
    return JSON.parse(line);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown JSON parse error";
    warnings.push({
      provider,
      sourceFile,
      line: sourceLine,
      message: `Skipped invalid JSON line: ${message}`,
    });
    return null;
  }
}

export function normalizeTimestamp(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) {
    return null;
  }

  const parsed = dayjs(value);
  if (!parsed.isValid()) {
    return null;
  }

  return parsed.toISOString();
}

export function formatDate(timestamp: string): string {
  return dayjs(timestamp).format("YYYY-MM-DD");
}

export function toNumber(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

export function basenameProjectName(projectPath?: string): string | undefined {
  if (!projectPath) {
    return undefined;
  }
  const trimmed = projectPath.replace(/[\\/]+$/, "");
  return path.basename(trimmed) || projectPath;
}

export function pickFirstString(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }
  return undefined;
}

export function extractMessageTexts(value: unknown): string[] {
  const texts: string[] = [];

  function visit(node: unknown): void {
    if (typeof node === "string") {
      const trimmed = node.trim();
      if (trimmed) {
        texts.push(trimmed);
      }
      return;
    }

    if (Array.isArray(node)) {
      for (const item of node) {
        visit(item);
      }
      return;
    }

    if (!node || typeof node !== "object") {
      return;
    }

    const obj = node as Record<string, unknown>;
    visit(obj.text);
    visit(obj.input_text);
    visit(obj.content);
  }

  visit(value);

  return [...new Set(texts)];
}

export function normalizeSessionPreview(value?: string): string | undefined {
  if (!value) {
    return undefined;
  }

  const cleaned = value
    .replace(/\r/g, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/# AGENTS\.md instructions[\s\S]*?<\/INSTRUCTIONS>/g, "")
    .replace(/<environment_context>[\s\S]*?<\/environment_context>/g, "")
    .replace(/# Files mentioned by the user:[\s\S]*?## My request for Codex:/g, "")
    .replace(/<local-command-caveat>[\s\S]*?<\/local-command-caveat>/g, "")
    .replace(/<command-name>[\s\S]*?<\/command-name>/g, "")
    .replace(/<command-message>[\s\S]*?<\/command-message>/g, "")
    .replace(/<command-args>[\s\S]*?<\/command-args>/g, "")
    .replace(/<local-command-stdout>[\s\S]*?<\/local-command-stdout>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1");

  const firstMeaningfulLine = cleaned
    .split(/\n+/)
    .map((line) => line.replace(/\s+/g, " ").trim())
    .find((line) => {
      if (!line) {
        return false;
      }

      const normalized = line.toLowerCase();
      if (line.startsWith("#") || line.startsWith("##")) {
        return false;
      }
      if (
        normalized.startsWith("set model to") ||
        normalized.startsWith("not logged in") ||
        normalized.startsWith("there's an issue with the selected model") ||
        normalized.startsWith("caveat:") ||
        normalized.startsWith("model ") ||
        normalized.startsWith("you are codex") ||
        normalized.startsWith("filesystem sandboxing") ||
        normalized.startsWith("language:") ||
        normalized.startsWith("lines ") ||
        normalized.startsWith("line ") ||
        normalized.startsWith("permission") ||
        normalized.startsWith("entrypoint:") ||
        normalized.startsWith("cwd:") ||
        normalized.startsWith("gitbranch:") ||
        normalized.startsWith("git branch:") ||
        normalized.startsWith("current_date") ||
        normalized.startsWith("timezone") ||
        normalized.startsWith("workdir") ||
        normalized.startsWith("output:") ||
        normalized === "found" ||
        normalized === "extracted" ||
        normalized === "关键问题" ||
        normalized === "严重问题" ||
        normalized === "重要问题"
      ) {
        return false;
      }
      if (/^📄\s+/u.test(line)) {
        return false;
      }
      if (/^[\u{1F534}\u{1F7E1}\u{1F7E2}]/u.test(line)) {
        return false;
      }
      if (/^[A-Za-z]:\\/.test(line) || /^[A-Za-z0-9._-]+[\\/].+/.test(line)) {
        return false;
      }
      if (/\.(java|kt|ts|tsx|js|jsx|py|md|json|yaml|yml|xml|docx|csv)$/i.test(line)) {
        return false;
      }
      if (/^(src|docs|config|generated|cache)[\\/]/i.test(line)) {
        return false;
      }
      if (/[\u4e00-\u9fff]/.test(line)) {
        return line.length >= 2;
      }
      return line.length >= 6;
    });

  if (!firstMeaningfulLine) {
    return undefined;
  }

  return firstMeaningfulLine.length > 80
    ? `${firstMeaningfulLine.slice(0, 77).trim()}...`
    : firstMeaningfulLine;
}

export function findMeaningfulSessionPreview(value: unknown): string | undefined {
  for (const text of extractMessageTexts(value)) {
    const preview = normalizeSessionPreview(text);
    if (preview) {
      return preview;
    }
  }
  return undefined;
}

export function makeBaseRecord(input: {
  provider: "codex" | "claude-code";
  sourceFile: string;
  sourceLine: number;
  timestamp: string;
  rawType?: string;
  sessionId?: string;
  requestId?: string;
  sessionPreview?: string;
  model?: string;
  projectPath?: string;
  projectName?: string;
  inputTokens?: number;
  cachedInputTokens?: number;
  outputTokens?: number;
  reasoningTokens?: number;
  totalTokens?: number;
}): UsageRecord {
  const inputTokens = input.inputTokens ?? 0;
  const cachedInputTokens = input.cachedInputTokens ?? 0;
  const outputTokens = input.outputTokens ?? 0;
  const reasoningTokens = input.reasoningTokens ?? 0;
  const totalTokens =
    input.totalTokens ?? inputTokens + cachedInputTokens + outputTokens + reasoningTokens;

  return {
    provider: input.provider,
    sessionId: input.sessionId,
    requestId: input.requestId,
    sessionPreview: input.sessionPreview,
    timestamp: input.timestamp,
    date: formatDate(input.timestamp),
    model: input.model,
    projectPath: input.projectPath,
    projectName: input.projectName ?? basenameProjectName(input.projectPath),
    inputTokens,
    cachedInputTokens,
    outputTokens,
    reasoningTokens,
    totalTokens,
    estimatedCost: null,
    estimatedCostCurrency: null,
    priceConfigured: false,
    sourceFile: input.sourceFile,
    sourceLine: input.sourceLine,
    rawType: input.rawType,
  };
}
