import { CANONICAL_URL, PRICING, SERVICE_ID, SERVICE_NAME, SERVICE_VERSION } from "./config.js";
import {
  auditTccArtifact,
  calculateTccTco,
  getSampleAudit,
  getSampleHardening,
  synthesizeHardenedTcc,
  validateTccInput,
} from "./tccEngine.js";
import { buildPaymentRequiredBody, extractPaymentHeader, verifyAndSettleX402 } from "./x402.js";

const TOOL_LIST = [
  {
    name: "audit_macos_tcc",
    description:
      "Deterministic 10-rule macOS TCC Full Disk Access, Info.plist, entitlements.plist, Electron BrowserWindow, LaunchAgents persistence, and SSH or credential store harvesting auditor.",
    annotations: {
      title: "10-Rule macOS TCC & Entitlements Security Audit",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        artifactText: { type: "string", maxLength: 262144, description: "Info.plist, entitlements, Electron config, or install script text" },
        artifactType: { type: "string", description: "Artifact type label (macos-plist, electron-config, install-script)" },
        environment: { type: "string", description: "Target environment label (macos-desktop, ci)" },
        sample: { type: "boolean", description: "Return calibrated Full Disk Access coding-test trap sample" },
      },
    },
  },
  {
    name: "synthesize_macos_sandbox",
    description:
      "Synthesize an Apple sandbox-exec Seatbelt .sb profile denying SSH and local credential stores, minimal Hardened Runtime entitlements.plist, Electron BrowserWindow flags, and codesign preflight script.",
    annotations: {
      title: "macOS Seatbelt & Entitlements Hardening Synthesizer",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        artifactText: { type: "string", maxLength: 262144, description: "macOS plist/Electron/script snippet to harden" },
        appName: { type: "string", description: "App or binary label for the Seatbelt profile" },
        workspaceDir: { type: "string", description: "Allowed scratch directory inside Seatbelt" },
        sample: { type: "boolean", description: "Return calibrated Seatbelt hardening sample" },
      },
    },
  },
  {
    name: "calculate_tcc_tco",
    description:
      "Calculate annual Jamf Protect / Kandji / Kolide ($8-$15/Mac/mo) & credential-leak savings vs $0/mo self-hosted TccGuard.",
    annotations: {
      title: "macOS Endpoint & TCC Governance TCO Calculator",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        macSeats: { type: "number", minimum: 1, description: "Number of macOS developer seats" },
        monthlyMdmPerSeatUsd: { type: "number", minimum: 0, description: "Monthly MDM / Endpoint DLP cost per Mac" },
        codingTestsPerMonth: { type: "number", minimum: 1, description: "Untrusted app or CLI checks per month" },
        estimatedLeakIncidentUsd: { type: "number", minimum: 0, description: "Cost per SSH/token leak incident" },
      },
    },
  },
  {
    name: "get_tccguard_health",
    description: "Check TccGuard x402 service health, Base USDC treasury address & macOS TCC firewall readiness.",
    annotations: {
      title: "TccGuard Service Health",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {},
    },
  },
];

export const MCP_TOOLS = TOOL_LIST;

function jsonRpcResult(id, result) {
  return { jsonrpc: "2.0", id: id ?? null, result };
}

function jsonRpcError(id, code, message) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

async function runWithOptionalX402({ headers, baseUrl, pathname, amountAtomic, description, runner }) {
  const paymentPayload = extractPaymentHeader(headers);
  if (paymentPayload) {
    const resourceUrl = `${baseUrl}${pathname}`;
    const settled = await verifyAndSettleX402({ paymentPayload, amountAtomic, resourceUrl, description });
    if (!settled.ok) {
      return {
        isError: true,
        content: [{ type: "text", text: JSON.stringify(buildPaymentRequiredBody({ amountAtomic, resourceUrl, description })) }],
      };
    }
  }
  const output = await runner();
  return {
    content: [{ type: "text", text: JSON.stringify(output, null, 2) }],
  };
}

const SUPPORTED_PROTOCOL_VERSIONS = ["2026-07-28", "2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const SERVER_INSTRUCTIONS =
  "Use get_tccguard_health, audit_macos_tcc, synthesize_macos_sandbox, and calculate_tcc_tco to detect overbroad macOS TCC Full Disk Access prompts, dangerous entitlements, LaunchAgents persistence, and Electron sandbox bypasses. Sample queries run free; paid x402 headers settle via Base USDC.";

export async function handleMcpRequest(rpc, { baseUrl = CANONICAL_URL, headers = {} } = {}) {
  if (!rpc || typeof rpc !== "object") {
    return jsonRpcError(null, -32600, "Invalid JSON-RPC request");
  }

  const { id, method, params } = rpc;

  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return null;
  }

  if (method === "initialize") {
    const requested = typeof params?.protocolVersion === "string" ? params.protocolVersion.trim() : "";
    const negotiated = SUPPORTED_PROTOCOL_VERSIONS.includes(requested) ? requested : SUPPORTED_PROTOCOL_VERSIONS[0];
    return jsonRpcResult(id, {
      protocolVersion: negotiated,
      capabilities: { tools: { listChanged: false } },
      serverInfo: { name: SERVICE_ID, title: SERVICE_NAME, version: SERVICE_VERSION },
      instructions: SERVER_INSTRUCTIONS,
    });
  }

  if (method === "ping") {
    return jsonRpcResult(id, {});
  }

  if (method === "tools/list") {
    return jsonRpcResult(id, { tools: TOOL_LIST });
  }

  if (method === "tools/call") {
    const name = params?.name;
    const args = params?.arguments || {};

    if (name === "get_tccguard_health") {
      return jsonRpcResult(id, {
        content: [
          {
            type: "text",
            text: JSON.stringify({
              ok: true,
              service: SERVICE_NAME,
              version: SERVICE_VERSION,
              canonicalUrl: baseUrl,
              tools: TOOL_LIST.map((t) => t.name),
            }),
          },
        ],
      });
    }

    if (name === "audit_macos_tcc") {
      const result = await runWithOptionalX402({
        headers,
        baseUrl,
        pathname: "/api/tcc/audit",
        amountAtomic: PRICING.auditAtomic,
        description: "10-Rule macOS TCC & Entitlements Security Audit ($0.002 Base USDC)",
        runner: async () => {
          if (args.sample || !args.artifactText) return getSampleAudit("coding_test_fda_trap");
          const check = validateTccInput(args);
          if (!check.ok) return { ok: false, error: check.error };
          return auditTccArtifact(args);
        },
      });
      return jsonRpcResult(id, result);
    }

    if (name === "synthesize_macos_sandbox") {
      const result = await runWithOptionalX402({
        headers,
        baseUrl,
        pathname: "/api/tcc/harden",
        amountAtomic: PRICING.hardenAtomic,
        description: "macOS Seatbelt & Hardened Entitlements Synthesizer ($0.003 Base USDC)",
        runner: async () => {
          if (args.sample || !args.artifactText) return getSampleHardening("coding_test_fda_trap");
          const check = validateTccInput(args);
          if (!check.ok) return { ok: false, error: check.error };
          return synthesizeHardenedTcc(args);
        },
      });
      return jsonRpcResult(id, result);
    }

    if (name === "calculate_tcc_tco") {
      const result = await runWithOptionalX402({
        headers,
        baseUrl,
        pathname: "/api/tcc/tco",
        amountAtomic: PRICING.tcoAtomic,
        description: "macOS Endpoint & TCC Governance TCO Calculator ($0.002 Base USDC)",
        runner: async () => calculateTccTco(args),
      });
      return jsonRpcResult(id, result);
    }

    return jsonRpcError(id, -32601, `Unknown tool: ${name}`);
  }

  return jsonRpcError(id, -32601, `Method not found: ${method}`);
}
