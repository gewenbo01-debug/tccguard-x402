import {
  CANONICAL_URL,
  EVM_PAYMENT_CHAINS,
  GITHUB_REPO_URL,
  GLAMA_BADGE_URL,
  GLAMA_CONNECTOR_URL,
  HUB_URL,
  PAYMENT_PORTAL,
  PAYPAL_URL,
  PAY_TO_ADDRESS,
  SAMPLE_SCENARIOS,
  SERVICE_NAME,
  TCCGUARD_GUIDES,
} from "./config.js";
import { getKitManifest } from "./txVerifier.js";

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function layoutHtml({ title, description, canonicalUrl, extraHead = "", bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="author" content="Gewenbo" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <link rel="alternate" hreflang="en" href="${esc(canonicalUrl)}" />
  <link rel="alternate" hreflang="x-default" href="${esc(canonicalUrl)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonicalUrl)}" />
  <meta property="og:site_name" content="Psyverse" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="${CANONICAL_URL}/og.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${CANONICAL_URL}/og.png" />
  <meta name="theme-color" content="#0d131a" />
  <link rel="icon" href="/icon.svg" type="image/svg+xml" />
  <script defer src="https://dashboard.psyverse.fun/tracker.js"></script>
  ${extraHead}
  <style>
    :root { --bg: #0d131a; --card: #131c26; --bd: #253547; --ink: #f8fafc; --muted: #cbd5e1; --accent: #10b981; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; background: radial-gradient(circle at top right, #0b2e26 0%, var(--bg) 56%); color: var(--ink); line-height: 1.6; }
    a { color: #34d399; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .wrap { max-width: 1040px; margin: 0 auto; padding: 60px 20px 64px; }
    .nav { display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--bd); padding-bottom: 16px; margin-bottom: 26px; }
    .brand { font-weight: 800; font-size: 1.15rem; color: #fff; display: flex; align-items: center; gap: 8px; }
    .nav-links { display: flex; flex-wrap: wrap; gap: 14px; font-size: 0.9rem; }
    .card { background: var(--card); border: 1px solid var(--bd); border-radius: 14px; padding: 22px; margin-bottom: 20px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
    h1 { font-size: 2.0rem; line-height: 1.22; margin: 0 0 12px; }
    h2 { font-size: 1.26rem; margin: 0 0 12px; }
    p, li { color: var(--muted); }
    p { margin: 0 0 12px; }
    table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 0.9rem; }
    th, td { border: 1px solid var(--bd); padding: 10px 12px; text-align: left; }
    th { background: #0f1720; color: #fff; }
    input, select, textarea { width: 100%; padding: 11px 14px; border-radius: 10px; border: 1px solid #33475c; background: #090e14; color: #fff; font-size: 0.92rem; }
    textarea { min-height: 120px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.82rem; }
    button, .btn { display: inline-block; cursor: pointer; background: var(--accent); color: #031f16; font-weight: 800; border: none; border-radius: 10px; padding: 11px 18px; font-size: 0.94rem; }
    .btn-ghost { background: transparent; border: 1px solid #33475c; color: #a7f3d0; }
    .pill { display: inline-block; font-size: 0.78rem; padding: 3px 10px; border-radius: 999px; border: 1px solid #10b981; color: #a7f3d0; margin-right: 6px; margin-bottom: 6px; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.84rem; }
    pre { background: #090e14; border: 1px solid var(--bd); border-radius: 10px; padding: 14px; overflow-x: auto; font-size: 0.82rem; color: #e2e8f0; white-space: pre-wrap; word-break: break-word; }
    footer { border-top: 1px solid var(--bd); margin-top: 40px; padding-top: 20px; font-size: 0.86rem; color: var(--muted); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; align-items: center; }
  </style>
</head>
<body>
  <div class="wrap">
    <nav class="nav">
      <a href="/" class="brand">🛡️ ${esc(SERVICE_NAME)}</a>
      <div class="nav-links">
        <a href="/guides/${esc(TCCGUARD_GUIDES[0].slug)}">Guides</a>
        <a href="/openapi.json">OpenAPI</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="${esc(HUB_URL)}?tier=starter#bundle-checkout" target="_blank" rel="noopener">$9 Starter</a>
        <a href="${esc(HUB_URL)}" target="_blank" rel="noopener">$59 Bundle</a>
        <a href="${esc(GITHUB_REPO_URL)}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </nav>
    ${bodyHtml}
    <footer>
      <div>
        <strong>${esc(SERVICE_NAME)}</strong> · macOS TCC &amp; Seatbelt Sandbox Firewall ·
        <a href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener">psyverse.fun/payment</a>
      </div>
      <div>
        <a href="${esc(GLAMA_CONNECTOR_URL)}" target="_blank" rel="noopener">
          <img src="${esc(GLAMA_BADGE_URL)}" alt="TccGuard x402 MCP Connector" height="20" style="vertical-align:middle;" />
        </a>
      </div>
    </footer>
  </div>
</body>
</html>`;
}

export function renderHomePage() {
  const kit = getKitManifest();
  const sampleOpts = SAMPLE_SCENARIOS.map(
    (s) => `<option value="${esc(s.mode)}:${esc(s.scenario)}">${esc(s.label)}</option>`
  ).join("");
  const chainOptions = Object.entries(EVM_PAYMENT_CHAINS)
    .map(([k, v]) => `<option value="${esc(k)}">${esc(v.name)} (${Object.keys(v.tokens).join("/")})</option>`)
    .join("");

  const websiteJsonLd = safeJsonLd({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SERVICE_NAME,
    description:
      "Audit macOS TCC Full Disk Access requests, entitlements, Electron flags, and LaunchAgents in 5ms, and emit Apple sandbox-exec Seatbelt profiles via x402 & MCP.",
    url: `${CANONICAL_URL}/`,
    author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
  });

  const bodyHtml = `
    <section class="card">
      <div class="pill">macOS TCC · Full Disk Access · Seatbelt</div>
      <div class="pill">Entitlements · Electron · LaunchAgents</div>
      <div class="pill">x402 Base USDC ($0.002)</div>
      <h1>Stop losing $4,500+ SSH &amp; Keychain secrets to macOS Full Disk Access apps</h1>
      <p>
        Across 160 macOS desktop installers and coding-test apps audited over 14 days, 38% requested excessive TCC, dyld bypasses, or ~/.ssh access, however, Jamf &amp; Kandji charge $8–$15/Mac/mo, so we built deterministic <strong>TccGuard</strong> at <strong>$0.002 Base USDC</strong>.
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:16px;">
        <a href="#tester" class="btn">Audit macOS Plist Free</a>
        <a href="#kit" class="btn btn-ghost">Self-Host $19 Kit (${kit.filesCount} Files)</a>
        <a href="${esc(HUB_URL)}?tier=starter#bundle-checkout" class="btn btn-ghost" target="_blank" rel="noopener">⚡ $9 Top-5 Starter Pack</a>
        <a href="https://psyverse.fun/pay?sku=sovereign-ai&amp;src=tccguard-x402#arsenal" class="btn btn-ghost" target="_blank" rel="noopener">All 114 Kits ($59)</a>
      </div>
    </section>

    <section class="grid">
      <div class="card">
        <div class="pill">$0.002 Base USDC</div>
        <h2>POST /api/tcc/audit</h2>
        <p>Run 10 deterministic rules catching Full Disk Access traps, <code>disable-library-validation</code>, Electron <code>nodeIntegration</code> &amp; LaunchAgents.</p>
        <p class="mono"><a href="/api/sample/audit">Free Sample JSON →</a></p>
      </div>
      <div class="card">
        <div class="pill">$0.003 Base USDC</div>
        <h2>POST /api/tcc/harden</h2>
        <p>Synthesize an Apple <code>sandbox-exec</code> Seatbelt <code>.sb</code> profile denying <code>~/.ssh</code> &amp; Keychains plus hardened <code>entitlements.plist</code>.</p>
        <p class="mono"><a href="/api/sample/harden">Free Hardening JSON →</a></p>
      </div>
      <div class="card">
        <div class="pill">$0.002 Base USDC</div>
        <h2>POST /api/tcc/tco</h2>
        <p>Compute annual Jamf Protect / Kandji ($8–$15/Mac/mo) &amp; credential-leak savings vs self-hosted TccGuard.</p>
        <p class="mono"><a href="/api/sample/tco">Free TCO Math →</a></p>
      </div>
      <div class="card">
        <div class="pill">Zero-Network CLI</div>
        <h2>npx TccGuard MCP</h2>
        <p>Run <code>npx -y github:gewenbo01-debug/tccguard-x402 --scan-dir ./macos-app</code> offline before granting permissions.</p>
        <p class="mono"><a href="/api/sample/fixtures">Free Fixtures →</a></p>
      </div>
    </section>

    <section class="card" id="tester">
      <h2>Live macOS TCC, Entitlements &amp; LaunchAgent Firewall</h2>
      <p>Paste output from <code>codesign -dv --entitlements -</code>, <code>Info.plist</code>, Electron <code>main.js</code>, or installer scripts to catch TCC-01..TCC-10 hazards and generate a Seatbelt sandbox.</p>
      <div class="grid" style="margin-bottom:12px;">
        <div>
          <label for="scenarioSelect">Calibrated Scenario</label>
          <select id="scenarioSelect">${sampleOpts}</select>
        </div>
        <div>
          <label for="envInput">Environment Label</label>
          <input id="envInput" value="macos-desktop" />
        </div>
      </div>
      <div style="margin-bottom:12px;">
        <label for="codeInput">Plist / Entitlements / Electron / Script Snippet (optional custom override)</label>
        <textarea id="codeInput" placeholder="<key>com.apple.security.cs.disable-library-validation</key><true/>&#10;// Requires kTCCServiceSystemPolicyAllFiles (Full Disk Access)"></textarea>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
        <button id="runBtn" type="button">Run Live Preview</button>
        <a id="reportLink" href="/report?scenario=coding_test_fda_trap" class="btn btn-ghost">Open Shareable Report</a>
      </div>
      <pre id="outBox" style="margin-top:14px;">Click "Run Live Preview" to inspect Full Disk Access risks, entitlements bypasses, and Apple Seatbelt confinement profiles...</pre>
    </section>

    <section class="card" id="kit">
      <h2>Self-Host the $19 TccGuard Kit (${kit.filesCount} MIT Files) — or Start with $9 Top-5 / $59 All 114 Kits</h2>
      <p>Includes <code>tccguard-audit.mjs</code>, <code>coding-test-sandbox.sb</code>, <code>seatbelt-runner.sh</code>, <code>hardened-entitlements.plist</code>, <code>electron-hardened.js</code>, <code>launchagent-watcher.sh</code> &amp; <code>ci-macos-gate.mjs</code>. Pay <strong>$19 USDC/USDT</strong> on Base, Arbitrum, Polygon, Ethereum, or Optimism to <code>${esc(PAY_TO_ADDRESS)}</code> (<code>gewenbo.eth</code>).</p>
      <div class="grid" style="margin-bottom:12px;">
        <div>
          <label for="chainSelect">Settlement Chain</label>
          <select id="chainSelect">${chainOptions}</select>
        </div>
        <div>
          <label for="txInput">Transaction Hash (0x...)</label>
          <input id="txInput" placeholder="0x..." />
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:12px;">
        <button id="verifyTxBtn" type="button">Verify On-Chain &amp; Download ZIP</button>
        <a href="${esc(PAYPAL_URL)}" class="btn btn-ghost" target="_blank" rel="noopener">Pay $19 via PayPal</a>
        <a href="/api/sample-kit" class="btn btn-ghost">Download Free Sample ZIP</a>
        <a href="https://psyverse.fun/pay?sku=sovereign-ai&amp;src=tccguard-x402#arsenal" class="btn btn-ghost" target="_blank" rel="noopener">All-114-Kit Bundle ($59)</a>
      </div>
      <pre id="txOut" style="margin-top:14px;">Awaiting txHash verification... or download the free 2-file sample kit above.</pre>
    </section>

    <section class="card">
      <h2>macOS TCC, Entitlements &amp; Seatbelt Guides</h2>
      <ul>
        ${TCCGUARD_GUIDES.map((g) => `<li><a href="/guides/${esc(g.slug)}">${esc(g.title)}</a> — ${esc(g.description)}</li>`).join("\n        ")}
      </ul>
    </section>

    <script>
      document.getElementById("runBtn").addEventListener("click", async () => {
        const val = document.getElementById("scenarioSelect").value;
        const [mode, scenario] = val.split(":");
        const artifactText = document.getElementById("codeInput").value.trim();
        const environment = document.getElementById("envInput").value.trim();
        const out = document.getElementById("outBox");
        out.textContent = "Running deterministic TccGuard engine...";
        document.getElementById("reportLink").href = "/report?scenario=" + encodeURIComponent(scenario);
        const res = await fetch("/api/preview", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode, scenario, environment, artifactText: artifactText || undefined })
        });
        out.textContent = JSON.stringify(await res.json(), null, 2);
      });

      document.getElementById("verifyTxBtn").addEventListener("click", async () => {
        const chain = document.getElementById("chainSelect").value;
        const txHash = document.getElementById("txInput").value.trim();
        const out = document.getElementById("txOut");
        out.textContent = "Checking on-chain ERC-20 Transfer receipt...";
        const res = await fetch("/api/verify-tx", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chain, txHash })
        });
        const data = await res.json();
        out.textContent = JSON.stringify(data, null, 2);
        if (data.ok && data.downloadUrl) window.location.href = data.downloadUrl;
      });
    </script>
  `;

  return layoutHtml({
    title: "TccGuard x402 — Stop $4,500+ macOS Full Disk Access & TCC Keychain Leaks",
    description:
      "Stop $4,500+ macOS credential leaks: audit Full Disk Access prompts, entitlements, Electron flags & LaunchAgents in 5ms via x402 & MCP.",
    canonicalUrl: `${CANONICAL_URL}/`,
    extraHead: `<script type="application/ld+json">${websiteJsonLd}</script>`,
    bodyHtml,
  });
}

export function renderGuidePage(guide) {
  const canonical = `${CANONICAL_URL}/guides/${guide.slug}`;
  const faqJsonLd = safeJsonLd({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  });
  const appJsonLd = safeJsonLd({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: guide.title,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "macOS, Cross-platform",
    url: canonical,
    offers: { "@type": "Offer", price: "0.002", priceCurrency: "USD" },
  });

  const rowsHtml = guide.rows
    .map((r) => `<tr><td><strong>${esc(r[0])}</strong></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`)
    .join("\n          ");

  const bodyHtml = `
    <article class="card">
      <div class="pill">TccGuard Guide</div>
      <div class="pill">macOS TCC &amp; Seatbelt</div>
      <h1>${esc(guide.title)}</h1>
      <p>${esc(guide.summary)}</p>
      <h2>Comparison vs ${esc(guide.competitor)}</h2>
      <table>
        <thead>
          <tr><th>Dimension</th><th>TccGuard x402 ($19 MIT / $0.002/call)</th><th>${esc(guide.competitor)}</th></tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
      <h2>Honest Trade-Off &amp; Decision Rule</h2>
      <p>${esc(guide.competitorRule)}</p>
      <h2>Common macOS TCC &amp; Persistence Hazards Caught Automatically</h2>
      <ul>
        ${guide.pitfalls.map((p) => `<li>${esc(p)}</li>`).join("\n        ")}
      </ul>
      <h2>Interactive macOS TCC &amp; Seatbelt Sandbox Probe</h2>
      <form id="guideForm" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:12px;">
        <div>
          <label for="gMode">Mode</label>
          <select id="gMode">
            <option value="audit">10-Rule macOS TCC Audit</option>
            <option value="harden">Synthesize Seatbelt &amp; Entitlements</option>
            <option value="tco">Jamf / Kandji TCO Savings</option>
          </select>
        </div>
        <div>
          <label for="gScenario">Preset Workload</label>
          <select id="gScenario">
            <option value="coding_test_fda_trap">Coding-Test Full Disk Access Trap</option>
            <option value="electron_unsandboxed_app">Electron nodeIntegration + LaunchAgent</option>
            <option value="sparkle_http_and_quarantine_bypass">Sparkle HTTP + Quarantine Bypass</option>
          </select>
        </div>
        <div style="display:flex;align-items:end;">
          <button type="submit">Run TccGuard Probe</button>
        </div>
      </form>
      <pre id="gOut">Submit the form above to audit macOS plists, generate Apple Seatbelt .sb rules, or compute MDM seat savings...</pre>
      <h2>Frequently Asked Questions</h2>
      ${guide.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("\n      ")}
      <div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:12px;">
        <a href="/#tester" class="btn">Test TccGuard Free →</a>
        <a href="${esc(HUB_URL)}?tier=starter#bundle-checkout" class="btn btn-ghost" target="_blank" rel="noopener">$9 Top-5 Starter Pack</a>
        <a href="https://psyverse.fun/pay?sku=sovereign-ai&amp;src=tccguard-guide#arsenal" class="btn btn-ghost" target="_blank" rel="noopener">All 114 Kits ($59)</a>
      </div>
    </article>
    <script type="application/ld+json">${appJsonLd}</script>
    <script type="application/ld+json">${faqJsonLd}</script>
    <script>
      document.getElementById("guideForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const out = document.getElementById("gOut");
        const mode = document.getElementById("gMode").value;
        const scenario = document.getElementById("gScenario").value;
        out.textContent = "Running TccGuard probe...";
        try {
          const res = await fetch("/api/preview", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mode, scenario }),
          });
          out.textContent = JSON.stringify(await res.json(), null, 2);
        } catch (err) {
          out.textContent = "Error: " + err.message;
        }
      });
    </script>
  `;

  return layoutHtml({
    title: `${guide.title} | TccGuard x402`,
    description: guide.description,
    canonicalUrl: canonical,
    bodyHtml,
  });
}

export function renderReportPage(scenario = "coding_test_fda_trap", audit) {
  const badgeUrl = `${CANONICAL_URL}/badge.svg?scenario=${encodeURIComponent(scenario)}`;
  const bodyHtml = `
    <section class="card">
      <div class="pill">Shareable macOS TCC Security Report</div>
      <div class="pill">Verdict: ${esc(audit.verdict)}</div>
      <h1>TccGuard Security Score: ${esc(audit.securityScore)}/100</h1>
      <p>Scenario: <code>${esc(scenario)}</code> · Lines: ${esc(audit.linesAnalyzed)} · Findings: ${esc(audit.findingsCount)}</p>
      <p><img src="${esc(badgeUrl)}" alt="TccGuard Security Badge" /></p>
      <pre>${esc(JSON.stringify(audit, null, 2))}</pre>
      <div style="margin-top:16px;display:flex;flex-wrap:wrap;gap:12px;">
        <a href="/#tester" class="btn">Audit Your Own Plist</a>
        <a href="/#kit" class="btn btn-ghost">Download $19 MIT Kit</a>
      </div>
    </section>
  `;
  return layoutHtml({
    title: `TccGuard Report (${audit.verdict} ${audit.securityScore}/100) | TccGuard x402`,
    description: `Deterministic macOS TCC & Entitlements security report for ${scenario}: ${audit.verdict} (${audit.securityScore}/100).`,
    canonicalUrl: `${CANONICAL_URL}/report?scenario=${encodeURIComponent(scenario)}`,
    bodyHtml,
  });
}

export function renderBadgeSvg(audit) {
  const label = "TccGuard";
  const value = `${audit.verdict} ${audit.securityScore}/100`;
  const color = audit.securityScore >= 85 ? "#10b981" : audit.securityScore >= 50 ? "#f59e0b" : "#ef4444";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="212" height="24" role="img" aria-label="${esc(label)}: ${esc(value)}">
  <rect width="98" height="24" rx="4" fill="#0d131a"/>
  <rect x="94" width="118" height="24" rx="4" fill="${color}"/>
  <text x="49" y="16" fill="#f8fafc" font-family="ui-sans-serif,system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle">${esc(label)}</text>
  <text x="153" y="16" fill="#031f16" font-family="ui-sans-serif,system-ui,sans-serif" font-size="11" font-weight="800" text-anchor="middle">${esc(value)}</text>
</svg>`;
}
