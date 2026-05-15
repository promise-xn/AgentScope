import fs from "node:fs";
import path from "node:path";
import type { PricingConfig, PricingEntry, ScanPaths } from "../types/usage";

const DEFAULT_COMMENT =
  "User-maintained model pricing. Update values manually from official provider pricing pages. Estimated cost is for reference only and is not an official bill.";

function normalizeNumber(value: unknown): number | null {
  if (value == null || value === "") {
    return null;
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function normalizeEntry(input: Partial<PricingEntry>): PricingEntry {
  return {
    provider: String(input.provider || "").trim(),
    modelName: String(input.modelName || "").trim(),
    currency: input.currency === "CNY" ? "CNY" : "USD",
    inputPricePer1M: normalizeNumber(input.inputPricePer1M),
    cachedInputPricePer1M: normalizeNumber(input.cachedInputPricePer1M),
    outputPricePer1M: normalizeNumber(input.outputPricePer1M),
    reasoningPricePer1M: normalizeNumber(input.reasoningPricePer1M),
    pricingUrl: String(input.pricingUrl || "").trim(),
    sourceType:
      input.sourceType === "user-custom" || input.sourceType === "estimated" ? input.sourceType : "official",
    updatedAt: String(input.updatedAt || "").trim(),
    notes: String(input.notes || "").trim(),
  };
}

function normalizeConfig(input: Partial<PricingConfig>): PricingConfig {
  const entries = Array.isArray(input.entries) ? input.entries.map((entry) => normalizeEntry(entry)) : [];
  return {
    comment: String(input.comment || DEFAULT_COMMENT).trim(),
    entries: entries.sort((a, b) => {
      const providerCompare = a.provider.localeCompare(b.provider);
      return providerCompare !== 0 ? providerCompare : a.modelName.localeCompare(b.modelName);
    }),
  };
}

function readJson(filePath: string): unknown {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

export function ensurePricingConfig(paths: ScanPaths): PricingConfig {
  fs.mkdirSync(path.dirname(paths.pricingFile), { recursive: true });

  if (!fs.existsSync(paths.pricingFile)) {
    const template = readDefaultPricingTemplate(paths);
    writePricingConfig(paths, template);
    return template;
  }

  try {
    const parsed = readJson(paths.pricingFile) as Partial<PricingConfig>;
    const normalized = normalizeConfig(parsed);
    writePricingConfig(paths, normalized);
    return normalized;
  } catch {
    const template = readDefaultPricingTemplate(paths);
    writePricingConfig(paths, template);
    return template;
  }
}

export function readDefaultPricingTemplate(paths: ScanPaths): PricingConfig {
  const parsed = readJson(paths.defaultPricingTemplateFile) as Partial<PricingConfig>;
  return normalizeConfig(parsed);
}

export function readPricingConfig(paths: ScanPaths): PricingConfig {
  return ensurePricingConfig(paths);
}

export function writePricingConfig(paths: ScanPaths, config: PricingConfig): void {
  const normalized = normalizeConfig(config);
  fs.writeFileSync(paths.pricingFile, `${JSON.stringify(normalized, null, 2)}\n`, "utf8");
}
