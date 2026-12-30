import assert from "node:assert/strict";
import http from "node:http";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PAY_TO_ADDRESS, TCCGUARD_GUIDES } from "../src/config.js";
import { routeRequest } from "../src/router.js";
import {
  SAMPLE_CODING_TEST_FDA_TRAP,
  SAMPLE_ELECTRON_UNSANDBOXED,
  SAMPLE_HARDENED_BUNDLE,
  SAMPLE_SPARKLE_AND_QUARANTINE,
  auditTccArtifact,
  calculateTccTco,
  synthesizeHardenedTcc,
} from "../src/tccEngine.js";
import { buildZipBuffer, evaluateTransferReceipt, signKitToken, verifyKitToken } from "../src/txVerifier.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");

function testEngine() {
  const fdaAudit = auditTccArtifact({ artifactText: SAMPLE_CODING_TEST_FDA_TRAP });
  assert.equal(fdaAudit.verdict, "BLOCK");
  assert.ok(fdaAudit.findings.some((f) => f.ruleId === "TCC-01"));
  assert.ok(fdaAudit.findings.some((f) => f.ruleId === "TCC-02"));
  assert.ok(fdaAudit.findings.some((f) => f.ruleId === "TCC-05"));
  assert.ok(fdaAudit.findings.some((f) => f.ruleId === "TCC-07"));
  assert.ok(fdaAudit.findings.some((f) => f.ruleId === "TCC-10"));

  const elecAudit = auditTccArtifact({ artifactText: SAMPLE_ELECTRON_UNSANDBOXED });
  assert.equal(elecAudit.verdict, "BLOCK");
  assert.ok(elecAudit.findings.some((f) => f.ruleId === "TCC-03"));
  assert.ok(elecAudit.findings.some((f) => f.ruleId === "TCC-04"));
  assert.ok(elecAudit.findings.some((f) => f.ruleId === "TCC-06"));

  const sparkleAudit = auditTccArtifact({ artifactText: SAMPLE_SPARKLE_AND_QUARANTINE });
  assert.equal(sparkleAudit.verdict, "BLOCK");
  assert.ok(sparkleAudit.findings.some((f) => f.ruleId === "TCC-08"));
  assert.ok(sparkleAudit.findings.some((f) => f.ruleId === "TCC-09"));

  const passAudit = auditTccArtifact({ artifactText: SAMPLE_HARDENED_BUNDLE });
  assert.equal(passAudit.verdict, "PASS");
  assert.equal(passAudit.securityScore, 100);

  const hardened = synthesizeHardenedTcc({ artifactText: SAMPLE_CODING_TEST_FDA_TRAP, appName: "proctor" });
  assert.equal(hardened.verifiedPostHardening.verdict, "PASS");
  assert.ok(hardened.seatbeltProfile.includes("(deny default)"));
  assert.ok(hardened.seatbeltProfile.includes("/.ssh"));

  const tco = calculateTccTco({ macSeats: 10, monthlyMdmPerSeatUsd: 14 });
  assert.equal(tco.annualMdmTaxUsd, 1680);
  assert.ok(tco.netFirstYearSavingsUsd > 1600);
}

function testZipAndVerifier() {
  const zip = buildZipBuffer();
  assert.equal(zip[0], 0x50);
  assert.equal(zip[1], 0x4b);

  const token = signKitToken({ txHash: "0x" + "a".repeat(64), chain: "arbitrum", symbol: "USDT", amountUsd: 19 });
  assert.equal(verifyKitToken(token).valid, true);

  const receipt = {
    status: "0x1",
    transactionHash: "0x" + "b".repeat(64),
    logs: [
      {
        address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
        topics: [
          "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",
          "0x" + "0".repeat(24) + "11".repeat(20),
          "0x" + "0".repeat(24) + PAY_TO_ADDRESS.slice(2).toLowerCase(),
        ],
        data: "0x0121eac0",
      },
    ],
  };
  const check = evaluateTransferReceipt({ receipt, chainKey: "arbitrum", minUsd: 19 });
  assert.equal(check.ok, true);
  assert.equal(check.symbol, "USDT");
}

async function testHttpAndMcp() {
  const server = http.createServer((req, res) => routeRequest(req, res));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const home = await fetch(`${base}/`);
    assert.equal(home.status, 200);
    const homeHtml = await home.text();
    assert.ok(homeHtml.includes("dashboard.psyverse.fun/tracker.js"));

    const headHome = await fetch(`${base}/`, { method: "HEAD" });
    assert.equal(headHome.status, 200);

    const guide = await fetch(`${base}/guides/${TCCGUARD_GUIDES[0].slug}`);
    assert.equal(guide.status, 200);

    const x402Audit = await fetch(`${base}/api/tcc/audit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ artifactText: SAMPLE_CODING_TEST_FDA_TRAP }),
    });
    assert.equal(x402Audit.status, 402);
    assert.ok(x402Audit.headers.get("payment-required"));

    const mcpList = await fetch(`${base}/mcp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
    });
    assert.equal(mcpList.status, 200);
    const mcpJson = await mcpList.json();
    assert.equal(mcpJson.result.tools.length, 4);
    for (const tool of mcpJson.result.tools) {
      assert.equal(tool.annotations.readOnlyHint, true);
    }
  } finally {
    server.close();
  }
}

function testCli() {
  const stdio = spawnSync(
    "node",
    [path.join(PROJECT_ROOT, "bin", "cli.mjs"), "--stdio"],
    {
      input: JSON.stringify({ jsonrpc: "2.0", id: 9, method: "tools/list" }) + "\n",
      encoding: "utf8",
    }
  );
  assert.equal(stdio.status, 0);
  assert.ok(stdio.stdout.includes("audit_macos_tcc"));

  const tcoRun = spawnSync("node", [path.join(PROJECT_ROOT, "bin", "cli.mjs"), "--tco"], { encoding: "utf8" });
  assert.equal(tcoRun.status, 0);
  assert.ok(tcoRun.stdout.includes("netFirstYearSavingsUsd"));
}

testEngine();
testZipAndVerifier();
await testHttpAndMcp();
testCli();
console.log("ALL TCCGUARD TESTS PASSED");
