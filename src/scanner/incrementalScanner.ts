import fs from "node:fs";
import { parseClaudeFile } from "../parser/claudeParser";
import { parseCodexFile } from "../parser/codexParser";
import type { Provider, ScanCache, ScanResult, WarningRecord } from "../types/usage";

const SCAN_CACHE_VERSION = 4;

function readCache(cacheFile: string): ScanCache {
  try {
    const raw = fs.readFileSync(cacheFile, "utf8");
    const parsed = JSON.parse(raw) as Partial<ScanCache>;
    if (parsed.version !== SCAN_CACHE_VERSION) {
      return { version: SCAN_CACHE_VERSION, files: {} };
    }
    return {
      version: parsed.version ?? SCAN_CACHE_VERSION,
      files: parsed.files ?? {},
    };
  } catch {
    return { version: SCAN_CACHE_VERSION, files: {} };
  }
}

function writeCache(cacheFile: string, cache: ScanCache): void {
  fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), "utf8");
}

function parseFile(provider: Provider, filePath: string, content: string) {
  return provider === "codex" ? parseCodexFile(filePath, content) : parseClaudeFile(filePath, content);
}

export function scanIncrementally(input: {
  cacheFile: string;
  codexFiles: string[];
  claudeFiles: string[];
}): ScanResult {
  const cache = readCache(input.cacheFile);
  const warnings: WarningRecord[] = [];
  let processedFiles = 0;
  let cacheHits = 0;

  const nextFiles: ScanCache["files"] = {};
  const allFiles = [
    ...input.codexFiles.map((filePath) => ({ provider: "codex" as const, filePath })),
    ...input.claudeFiles.map((filePath) => ({ provider: "claude-code" as const, filePath })),
  ];

  for (const entry of allFiles) {
    let stats: fs.Stats;
    try {
      stats = fs.statSync(entry.filePath);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown stat error";
      warnings.push({
        provider: entry.provider,
        sourceFile: entry.filePath,
        message: `Skipped unreadable file: ${message}`,
      });
      continue;
    }

    const cacheEntry = cache.files[entry.filePath];
    if (cacheEntry && cacheEntry.size === stats.size && cacheEntry.mtimeMs === stats.mtimeMs) {
      nextFiles[entry.filePath] = cacheEntry;
      cacheHits += 1;
      continue;
    }

    processedFiles += 1;

    try {
      const content = fs.readFileSync(entry.filePath, "utf8");
      const parsed = parseFile(entry.provider, entry.filePath, content);
      nextFiles[entry.filePath] = {
        path: entry.filePath,
        size: stats.size,
        mtimeMs: stats.mtimeMs,
        records: parsed.records,
        warnings: parsed.warnings,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown read error";
      warnings.push({
        provider: entry.provider,
        sourceFile: entry.filePath,
        message: `Skipped file after read failure: ${message}`,
      });
    }
  }

  const allRecords = Object.values(nextFiles).flatMap((entry) => entry.records);
  const allWarnings = [...warnings, ...Object.values(nextFiles).flatMap((entry) => entry.warnings)];

  writeCache(input.cacheFile, {
    version: SCAN_CACHE_VERSION,
    files: nextFiles,
  });

  return {
    records: allRecords,
    warnings: allWarnings,
    processedFiles,
    cacheHits,
  };
}
