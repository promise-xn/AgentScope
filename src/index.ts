import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { exec } from "node:child_process";
import chokidar from "chokidar";
import { Command } from "commander";
import { applyEstimatedCosts } from "./cost/costCalculator";
import { writeDataFiles, buildDashboardData } from "./output/writeData";
import { writeCsv } from "./output/writeCsv";
import { readDefaultPricingTemplate, readPricingConfig, writePricingConfig } from "./pricing/pricingStore";
import { ensureRuntimeDirectories, findLogFiles, getScanPaths } from "./scanner/fileScanner";
import { scanIncrementally } from "./scanner/incrementalScanner";
import type { PricingConfig, ScanResult } from "./types/usage";

function sortRecords<T extends { timestamp: string }>(records: T[]): T[] {
  return [...records].sort((a, b) => a.timestamp.localeCompare(b.timestamp));
}

async function runScan(): Promise<ScanResult & { outputDir: string }> {
  const paths = getScanPaths();
  ensureRuntimeDirectories(paths);
  const pricing = readPricingConfig(paths);

  const found = await findLogFiles(paths);
  const scanResult = scanIncrementally({
    cacheFile: paths.cacheFile,
    codexFiles: found.codex,
    claudeFiles: found.claude,
  });

  const records = sortRecords(applyEstimatedCosts(scanResult.records, pricing));
  const dashboard = buildDashboardData(records, scanResult.warnings, pricing);
  writeDataFiles(paths.generatedDir, dashboard, records);
  writeCsv(paths.generatedDir, records);

  return {
    ...scanResult,
    records,
    outputDir: paths.generatedDir,
  };
}

function printScanSummary(result: ScanResult & { outputDir: string }): void {
  const providerCounts = result.records.reduce(
    (acc, record) => {
      acc[record.provider] += 1;
      return acc;
    },
    { codex: 0, "claude-code": 0 },
  );

  console.log(
    [
      `Scan complete.`,
      `Records: ${result.records.length}`,
      `Codex: ${providerCounts.codex}`,
      `Claude Code: ${providerCounts["claude-code"]}`,
      `Processed files: ${result.processedFiles}`,
      `Cache hits: ${result.cacheHits}`,
      `Warnings: ${result.warnings.length}`,
      `Output: ${result.outputDir}`,
    ].join(" "),
  );
}

function contentTypeFor(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  switch (ext) {
    case ".html":
      return "text/html; charset=utf-8";
    case ".js":
      return "application/javascript; charset=utf-8";
    case ".css":
      return "text/css; charset=utf-8";
    case ".json":
      return "application/json; charset=utf-8";
    case ".csv":
      return "text/csv; charset=utf-8";
    default:
      return "text/plain; charset=utf-8";
  }
}

function sendJson(res: http.ServerResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload, null, 2));
}

async function readRequestJson(req: http.IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  const text = Buffer.concat(chunks).toString("utf8").trim();
  return text ? JSON.parse(text) : {};
}

function openBrowser(url: string): void {
  if (process.platform === "win32") {
    exec(`start "" "${url}"`);
  } else {
    console.log(`Open ${url} in your browser.`);
  }
}

function startServer(port = 4173): void {
  const webDir = path.resolve("web");
  const paths = getScanPaths();

  const server = http.createServer((req, res) => {
    void (async () => {
      const requestPath = req.url?.split("?")[0] || "/";

      if (requestPath === "/api/pricing" && req.method === "GET") {
        sendJson(res, 200, readPricingConfig(paths));
        return;
      }

      if (requestPath === "/api/pricing/export" && req.method === "GET") {
        const pricing = readPricingConfig(paths);
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Content-Disposition", 'attachment; filename="pricing.json"');
        res.end(`${JSON.stringify(pricing, null, 2)}\n`);
        return;
      }

      if (requestPath === "/api/pricing/save" && req.method === "POST") {
        try {
          const payload = (await readRequestJson(req)) as { config?: PricingConfig };
          if (!payload.config) {
            sendJson(res, 400, { error: "Missing config payload." });
            return;
          }
          writePricingConfig(paths, payload.config);
          const result = await runScan();
          sendJson(res, 200, {
            ok: true,
            message: "Pricing saved and dashboard rebuilt.",
            records: result.records.length,
          });
        } catch (error) {
          sendJson(res, 400, {
            ok: false,
            error: error instanceof Error ? error.message : "Invalid request.",
          });
        }
        return;
      }

      if (requestPath === "/api/pricing/import" && req.method === "POST") {
        try {
          const payload = (await readRequestJson(req)) as { config?: PricingConfig };
          if (!payload.config) {
            sendJson(res, 400, { error: "Missing config payload." });
            return;
          }
          writePricingConfig(paths, payload.config);
          const result = await runScan();
          sendJson(res, 200, {
            ok: true,
            message: "Pricing imported and dashboard rebuilt.",
            records: result.records.length,
          });
        } catch (error) {
          sendJson(res, 400, {
            ok: false,
            error: error instanceof Error ? error.message : "Invalid import payload.",
          });
        }
        return;
      }

      if (requestPath === "/api/pricing/reset" && req.method === "POST") {
        const template = readDefaultPricingTemplate(paths);
        writePricingConfig(paths, template);
        const result = await runScan();
        sendJson(res, 200, {
          ok: true,
          message: "Pricing reset to default template and dashboard rebuilt.",
          records: result.records.length,
        });
        return;
      }

      if (requestPath === "/api/rebuild" && req.method === "POST") {
        const result = await runScan();
        sendJson(res, 200, {
          ok: true,
          message: "Dashboard rebuilt.",
          records: result.records.length,
        });
        return;
      }

      const safePath = requestPath === "/" ? "/index.html" : requestPath;
      const relativePath = safePath.replace(/^\/+/, "");
      const candidates = [
        path.join(webDir, relativePath),
        path.join(paths.generatedDir, relativePath),
      ];

      const matched = candidates.find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
      if (!matched) {
        res.statusCode = 404;
        res.end("Not Found");
        return;
      }

      res.statusCode = 200;
      res.setHeader("Content-Type", contentTypeFor(matched));
      res.end(fs.readFileSync(matched));
    })().catch((error) => {
      sendJson(res, 500, {
        ok: false,
        error: error instanceof Error ? error.message : "Server error.",
      });
    });
  });

  server.listen(port, () => {
    const url = `http://127.0.0.1:${port}/`;
    console.log(`Server running at ${url}`);
    openBrowser(url);
  });
}

async function main(): Promise<void> {
  const program = new Command();
  program.name("AgentScope").description("Local AI coding agent usage dashboard");

  program
    .command("scan")
    .description("Scan local logs and generate dashboard assets")
    .action(async () => {
      const result = await runScan();
      printScanSummary(result);
    });

  program
    .command("watch")
    .description("Watch local logs and regenerate assets")
    .action(async () => {
      const paths = getScanPaths();
      ensureRuntimeDirectories(paths);
      const initial = await runScan();
      printScanSummary(initial);

      const watcher = chokidar.watch([paths.codexSessions, paths.claudeProjects], {
        ignoreInitial: true,
        persistent: true,
      });

      let timer: NodeJS.Timeout | null = null;
      const rerun = () => {
        if (timer) {
          clearTimeout(timer);
        }
        timer = setTimeout(async () => {
          try {
            const result = await runScan();
            printScanSummary(result);
          } catch (error) {
            console.error("Rescan failed:", error);
          }
        }, 500);
      };

      watcher.on("add", rerun).on("change", rerun).on("unlink", rerun);
      console.log("Watching log directories for changes...");
    });

  program
    .command("serve")
    .description("Start a local static dashboard server")
    .action(async () => {
      const result = await runScan();
      printScanSummary(result);
      startServer();
    });

  await program.parseAsync(process.argv);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
