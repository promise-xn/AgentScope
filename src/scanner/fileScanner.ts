import fs from "node:fs";
import path from "node:path";
import fg from "fast-glob";
import pathsConfig from "../../config/paths.json";
import type { ScanPaths } from "../types/usage";

function expandWindowsEnv(inputPath: string): string {
  return inputPath.replace(/%([^%]+)%/g, (_, key: string) => process.env[key] ?? `%${key}%`);
}

export function getScanPaths(): ScanPaths {
  return {
    codexSessions: path.resolve(expandWindowsEnv(pathsConfig.codexSessions)),
    claudeProjects: path.resolve(expandWindowsEnv(pathsConfig.claudeProjects)),
    generatedDir: path.resolve(pathsConfig.generatedDir),
    cacheFile: path.resolve(pathsConfig.cacheFile),
    pricingFile: path.resolve("config/pricing.json"),
    defaultPricingTemplateFile: path.resolve("config/default-pricing-template.json"),
  };
}

export function ensureRuntimeDirectories(paths: ScanPaths): void {
  fs.mkdirSync(paths.generatedDir, { recursive: true });
  fs.mkdirSync(path.dirname(paths.cacheFile), { recursive: true });
}

export async function findLogFiles(paths: ScanPaths): Promise<{ codex: string[]; claude: string[] }> {
  const codexPattern = path.join(paths.codexSessions, "**/*.jsonl").replace(/\\/g, "/");
  const claudePattern = path.join(paths.claudeProjects, "**/*.jsonl").replace(/\\/g, "/");

  const [codex, claude] = await Promise.all([
    fg(codexPattern, { onlyFiles: true, suppressErrors: true }),
    fg(claudePattern, { onlyFiles: true, suppressErrors: true }),
  ]);

  return {
    codex: codex.map((file) => path.resolve(file)),
    claude: claude.map((file) => path.resolve(file)),
  };
}
