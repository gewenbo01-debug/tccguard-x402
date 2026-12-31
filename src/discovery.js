import {
  BASE_USDC_ADDRESS,
  CANONICAL_URL,
  GITHUB_REPO_URL,
  HUB_URL,
  PAYMENT_PORTAL,
  PAY_TO_ADDRESS,
  PRICING,
  SERVICE_ID,
  SERVICE_NAME,
  SERVICE_VERSION,
  TCCGUARD_GUIDES,
} from "./config.js";
import {
  calculateTccTco,
  generateTccFixtures,
  getSampleAudit,
  getSampleHardening,
} from "./tccEngine.js";

function buildAccept(amountAtomic, description, resourceUrl) {
  return [
    {
      scheme: "exact",
      network: "eip155:8453",
      amount: String(amountAtomic),
      asset: BASE_USDC_ADDRESS,
      payTo: PAY_TO_ADDRESS,
      maxTimeoutSeconds: 120,
      extra: {
        name: "USD Coin",
        version: "2",
        resource: resourceUrl,
        description,
      },
    },
  ];
}

export function buildX402Catalog(baseUrl = CANONICAL_URL) {
  const endpoints = [
    {
      method: "POST",
      url: `${baseUrl}/api/tcc/audit`,
      pricing: "$0.002 USDC (Base)",
      description:
        "10-rule macOS TCC Full Disk Access, Entitlements, Electron & LaunchAgents firewall ($0.002 Base USDC)",
      accepts: buildAccept(
        PRICING.auditAtomic,
        "10-Rule macOS TCC & Entitlements Security Audit ($0.002 Base USDC)",
        `${baseUrl}/api/tcc/audit`
      ),
    },
    {
      method: "POST",
      url: `${baseUrl}/api/tcc/harden`,
      pricing: "$0.003 USDC (Base)",
      description:
        "Synthesize Apple sandbox-exec Seatbelt .sb profile, hardened entitlements.plist & Electron flags ($0.003 Base USDC)",
      accepts: buildAccept(
        PRICING.hardenAtomic,
        "macOS Seatbelt & Hardened Entitlements Synthesizer ($0.003 Base USDC)",
        `${baseUrl}/api/tcc/harden`
      ),
    },
    {
      method: "POST",
      url: `${baseUrl}/api/tcc/tco`,
      pricing: "$0.002 USDC (Base)",
      description:
        "Calculate annual Jamf Protect / Kandji ($8-$15/Mac/mo) & credential-leak savings vs self-hosted TccGuard ($0.002 Base USDC)",
      accepts: buildAccept(
        PRICING.tcoAtomic,
        "macOS Endpoint & TCC Governance TCO Calculator ($0.002 Base USDC)",
        `${baseUrl}/api/tcc/tco`
      ),
    },
    {
      method: "GET",
      url: `${baseUrl}/api/tcc/fixtures`,
      pricing: "$0.002 USDC (Base)",
      description:
        "Calibrated macOS TCC Full Disk Access, Electron & LaunchAgents chaos fixtures ($0.002 Base USDC)",
      accepts: buildAccept(
        PRICING.fixturesAtomic,
        "Calibrated macOS TCC Security Fixtures ($0.002 Base USDC)",
        `${baseUrl}/api/tcc/fixtures`
      ),
    },
  ];

  return {
    version: "x402/2",
    x402Version: 2,
    service: `${SERVICE_NAME} — macOS TCC Full Disk Access, Entitlements & Seatbelt Firewall`,
    payTo: PAY_TO_ADDRESS,
    network: "eip155:8453",
    sampleUrl: `${baseUrl}/api/sample/audit`,
    resources: endpoints.map((e) => e.url),
    accepts: endpoints[0].accepts,
    endpoints,
    discovery: {
      mcp: `${baseUrl}/mcp`,
      mcpManifest: `${baseUrl}/.well-known/mcp.json`,
      openapi: `${baseUrl}/openapi.json`,
      llms: `${baseUrl}/llms.txt`,
    },
    hub: HUB_URL,
  };
}

export function buildMcpManifest(baseUrl = CANONICAL_URL) {
  return {
    name: SERVICE_ID,
    displayName: SERVICE_NAME,
    version: SERVICE_VERSION,
    description:
      "macOS TCC Full Disk Access, entitlements, Electron & LaunchAgents firewall plus Apple sandbox-exec Seatbelt generator via x402 ($0.002), MCP & CLI.",
    url: baseUrl,
    mcpEndpoint: `${baseUrl}/mcp`,
    transport: "streamable-http",
    payment: {
      protocol: "x402",
      network: "eip155:8453",
      asset: "USDC",
      payTo: PAY_TO_ADDRESS,
    },
    repository: GITHUB_REPO_URL,
  };
}

export function buildOpenApiSpec(baseUrl = CANONICAL_URL) {
  const sampleAudit = getSampleAudit("coding_test_fda_trap");
  const sampleHarden = getSampleHardening("coding_test_fda_trap");
  const sampleTco = calculateTccTco({});
  const sampleFixtures = generateTccFixtures();

  return {
    openapi: "3.1.0",
    info: {
      title: `${SERVICE_NAME} API`,
      version: SERVICE_VERSION,
      description:
        "Deterministic 10-rule macOS TCC Full Disk Access, entitlements, Electron & LaunchAgents firewall, Apple Seatbelt sandbox synthesizer, and Jamf/Kandji TCO calculator.",
      "x-guidance":
        "Call FREE GET /api/sample/audit or POST /api/preview first. Paid Base USDC x402 routes (/api/tcc/audit, /api/tcc/harden, /api/tcc/tco, /api/tcc/fixtures) return HTTP 402 with PAYMENT-REQUIRED.",
      contact: {
        name: "Gewenbo (Psyverse)",
        url: PAYMENT_PORTAL,
        email: "gewenbo888@gmail.com",
      },
    },
    servers: [{ url: baseUrl }],
    paths: {
      "/api/health": {
        get: {
          operationId: "getTccGuardHealth",
          summary: "Service health & x402 treasury configuration",
          security: [],
          responses: { 200: { description: "Healthy service metadata" } },
        },
      },
      "/api/sample/audit": {
        get: {
          operationId: "getSampleTccAudit",
          summary: "Free calibrated sample macOS TCC & entitlement audit",
          security: [],
          responses: {
            200: {
              description: "Sample audit JSON",
              content: { "application/json": { example: sampleAudit } },
            },
          },
        },
      },
      "/api/tcc/audit": {
        post: {
          operationId: "auditMacosTcc",
          summary: "Paid x402 ($0.002 Base USDC) 10-rule macOS TCC & entitlement audit",
          "x-payment-info": {
            protocols: [{ x402: { network: "eip155:8453", asset: "USDC" } }],
            price: { mode: "fixed", amount: "0.002", currency: "USD" },
          },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    artifactText: { type: "string" },
                    artifactType: { type: "string" },
                    environment: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Audit report", content: { "application/json": { example: sampleAudit } } },
            402: { description: "x402 Payment Required ($0.002 Base USDC)" },
          },
        },
      },
      "/api/tcc/harden": {
        post: {
          operationId: "synthesizeMacosSandbox",
          summary: "Paid x402 ($0.003 Base USDC) synthesize Apple Seatbelt .sb profile & hardened entitlements",
          "x-payment-info": {
            protocols: [{ x402: { network: "eip155:8453", asset: "USDC" } }],
            price: { mode: "fixed", amount: "0.003", currency: "USD" },
          },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    artifactText: { type: "string" },
                    appName: { type: "string" },
                    workspaceDir: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Hardening bundle JSON", content: { "application/json": { example: sampleHarden } } },
            402: { description: "x402 Payment Required ($0.003 Base USDC)" },
          },
        },
      },
      "/api/tcc/tco": {
        post: {
          operationId: "calculateTccTco",
          summary: "Paid x402 ($0.002 Base USDC) Jamf/Kandji MDM vs TccGuard TCO calculator",
          "x-payment-info": {
            protocols: [{ x402: { network: "eip155:8453", asset: "USDC" } }],
            price: { mode: "fixed", amount: "0.002", currency: "USD" },
          },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    macSeats: { type: "number" },
                    monthlyMdmPerSeatUsd: { type: "number" },
                    codingTestsPerMonth: { type: "number" },
                    estimatedLeakIncidentUsd: { type: "number" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "TCO report", content: { "application/json": { example: sampleTco } } },
            402: { description: "x402 Payment Required ($0.002 Base USDC)" },
          },
        },
      },
      "/api/tcc/fixtures": {
        get: {
          operationId: "listTccFixtures",
          summary: "Paid x402 ($0.002 Base USDC) calibrated macOS TCC & Electron security fixtures",
          "x-payment-info": {
            protocols: [{ x402: { network: "eip155:8453", asset: "USDC" } }],
            price: { mode: "fixed", amount: "0.002", currency: "USD" },
          },
          responses: {
            200: { description: "Fixtures JSON", content: { "application/json": { example: sampleFixtures } } },
            402: { description: "x402 Payment Required ($0.002 Base USDC)" },
          },
        },
      },
    },
  };
}

export function buildLlmsTxt(baseUrl = CANONICAL_URL) {
  return `# ${SERVICE_NAME}
> Deterministic macOS TCC Full Disk Access, Entitlements, Electron & LaunchAgents firewall plus Apple sandbox-exec Seatbelt generator and zero-network CLI/MCP.

## Canonical Endpoints
- Web UI & Interactive Auditor: ${baseUrl}/
- Streamable HTTP MCP: ${baseUrl}/mcp
- x402 Discovery Catalog: ${baseUrl}/.well-known/x402.json
- OpenAPI Spec: ${baseUrl}/openapi.json
- Free Sample Audit: ${baseUrl}/api/sample/audit
- Paid x402 Audit ($0.002 Base USDC): ${baseUrl}/api/tcc/audit
- Paid x402 Harden ($0.003 Base USDC): ${baseUrl}/api/tcc/harden
- Paid x402 TCO ($0.002 Base USDC): ${baseUrl}/api/tcc/tco
- Paid x402 Fixtures ($0.002 Base USDC): ${baseUrl}/api/tcc/fixtures

## Local CLI & stdio MCP
\`\`\`bash
npx -y github:gewenbo01-debug/tccguard-x402 --scan-dir ./macos-app
npx -y github:gewenbo01-debug/tccguard-x402 --stdio
\`\`\`

## Guides
${TCCGUARD_GUIDES.map((g) => `- ${g.title}: ${baseUrl}/guides/${g.slug}`).join("\n")}

## Payment & Bundle
- PayTo: ${PAY_TO_ADDRESS} (Base USDC)
- Sovereign Portal: ${PAYMENT_PORTAL}
- All-125-Kit Bundle: ${HUB_URL}
`;
}
