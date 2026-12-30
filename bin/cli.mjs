#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { handleMcpRequest } from "../src/mcp.js";
import {
  auditTccArtifact,
  calculateTccTco,
  generateTccFixtures,
  getSampleAudit,
  getSampleHardening,
  synthesizeHardenedTcc,
} from "../src/tccEngine.js";

const args = process.argv.slice(2);

function getArg(flag, fallback = null) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith("--")) return args[idx + 1];
  return fallback;
}

if (args.includes("--stdio")) {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      const rpc = JSON.parse(trimmed);
      const reply = await handleMcpRequest(rpc);
      if (reply !== null) process.stdout.write(`${JSON.stringify(reply)}\n`);
    } catch (err) {
      process.stdout.write(
        `${JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: err.message } })}\n`
      );
    }
  });
} else if (args.includes("--scan-dir")) {
  const rootDir = path.resolve(getArg("--scan-dir", "."));
  const files = [];
  function walk(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (["node_modules", ".git", ".next", "dist", "build"].includes(ent.name)) continue;
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(p);
      else if (/\.(?:plist|entitlements|js|mjs|ts|sh|json)$/.test(ent.name)) {
        files.push(p);
      }
    }
  }
  if (fs.existsSync(rootDir)) walk(rootDir);
  const combined = files.slice(0, 50).map((f) => fs.readFileSync(f, "utf8")).join("\n");
  const out = combined.trim()
    ? auditTccArtifact({ artifactText: combined, environment: "ci-scan-dir" })
    : { ok: true, verdict: "PASS", securityScore: 100, findingsCount: 0, findings: [] };
  console.log(JSON.stringify({ scannedFiles: files.length, ...out }, null, 2));
  if (out.verdict === "BLOCK") process.exitCode = 1;
} else if (args.includes("--audit")) {
  const target = getArg("--audit");
  if (args.includes("--sample") || !target) {
    const out = getSampleAudit("coding_test_fda_trap");
    console.log(JSON.stringify(out, null, 2));
    if (out.verdict === "BLOCK") process.exitCode = 1;
  } else {
    const artifactText = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : target;
    const out = auditTccArtifact({ artifactText });
    console.log(JSON.stringify(out, null, 2));
    if (out.verdict === "BLOCK") process.exitCode = 1;
  }
} else if (args.includes("--harden")) {
  if (args.includes("--sample")) {
    console.log(JSON.stringify(getSampleHardening("coding_test_fda_trap"), null, 2));
  } else {
    const target = getArg("--harden");
    const artifactText = target && fs.existsSync(target) ? fs.readFileSync(target, "utf8") : target || "";
    console.log(JSON.stringify(synthesizeHardenedTcc({ artifactText }), null, 2));
  }
} else if (args.includes("--tco")) {
  console.log(
    JSON.stringify(
      calculateTccTco({
        macSeats: Number(getArg("--seats", "10")),
        monthlyMdmPerSeatUsd: Number(getArg("--seat-cost", "14")),
        codingTestsPerMonth: Number(getArg("--checks", "8")),
      }),
      null,
      2
    )
  );
} else if (args.includes("--fixtures")) {
  console.log(JSON.stringify(generateTccFixtures(), null, 2));
} else {
  console.log(`TccGuard x402 CLI (https://tccguard.psyverse.fun)
Usage:
  tccguard-x402 --stdio
  tccguard-x402 --audit --sample
  tccguard-x402 --harden --sample
  tccguard-x402 --scan-dir ./macos-app
  tccguard-x402 --tco --seats 10 --seat-cost 14
`);
}
