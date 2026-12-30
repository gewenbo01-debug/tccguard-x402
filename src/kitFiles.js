export const KIT_FILES = [
  {
    name: "README.md",
    content: `# TccGuard macOS TCC & Seatbelt Sandbox Kit (MIT)

Zero-dependency macOS TCC Full Disk Access, Entitlements, Electron & LaunchAgents firewall plus Apple sandbox-exec Seatbelt confinement templates.

## Quick Run
\`\`\`bash
node tccguard-audit.mjs ./Info.plist
bash seatbelt-runner.sh /tmp/test-sandbox /usr/bin/env
node ci-macos-gate.mjs ./macos-app
\`\`\`
`,
  },
  {
    name: "tccguard-audit.mjs",
    content: `#!/usr/bin/env node
import fs from "node:fs";

const target = process.argv[2];
if (!target || !fs.existsSync(target)) {
  console.error("Usage: node tccguard-audit.mjs <plist|js|sh>");
  process.exit(2);
}
const text = fs.readFileSync(target, "utf8");
const findings = [];
if (/com\\.apple\\.security\\.cs\\.(?:disable-library-validation|allow-dyld-environment-variables)|com\\.apple\\.security\\.get-task-allow/.test(text)) {
  findings.push("TCC-02: Dangerous Hardened-Runtime bypass entitlement");
}
if (/kTCCServiceSystemPolicyAllFiles|NSScreenCaptureUsageDescription|NSAppleEventsUsageDescription/.test(text)) {
  findings.push("TCC-01: Overbroad macOS TCC permission request");
}
if (/nodeIntegration\\s*:\\s*true|contextIsolation\\s*:\\s*false|sandbox\\s*:\\s*false/.test(text)) {
  findings.push("TCC-03: Unsandboxed Electron BrowserWindow configuration");
}
if (/(?:~\\/|\\$HOME\\/)\\.(?:ssh|aws|kube)|Library\\/Keychains|com\\.apple\\.TCC\\/TCC\\.db/.test(text)) {
  findings.push("TCC-05/07: Sensitive credential or TCC.db access path");
}
console.log(JSON.stringify({ file: target, ok: findings.length === 0, findings }, null, 2));
if (findings.length) process.exit(1);
`,
  },
  {
    name: "coding-test-sandbox.sb",
    content: `(version 1)
;; Isolate untrusted coding-test or CLI runners on macOS
(deny default)
(allow process-exec process-fork sysctl-read mach-lookup)
(allow file-read* (subpath "/System") (subpath "/usr/lib") (subpath "/usr/bin") (subpath "/opt/homebrew"))
(allow file-read* file-write* (subpath (param "WORKDIR")))
(deny file-read* file-write*
  (subpath (string-append (param "HOME") "/.ssh"))
  (subpath (string-append (param "HOME") "/.aws"))
  (subpath (string-append (param "HOME") "/.kube"))
  (subpath (string-append (param "HOME") "/.gnupg"))
  (subpath (string-append (param "HOME") "/Library/Keychains"))
  (subpath (string-append (param "HOME") "/Library/Messages"))
  (subpath (string-append (param "HOME") "/Library/Application Support/Google/Chrome"))
  (subpath "/Library/Application Support/com.apple.TCC"))
`,
  },
  {
    name: "seatbelt-runner.sh",
    content: `#!/bin/bash
set -euo pipefail
WORKDIR="\${1:-/tmp/tccguard-sandbox}"
shift || true
mkdir -p "$WORKDIR"
exec sandbox-exec -D HOME="$HOME" -D WORKDIR="$WORKDIR" -f "$(dirname "$0")/coding-test-sandbox.sb" "$@"
`,
  },
  {
    name: "hardened-entitlements.plist",
    content: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>com.apple.security.app-sandbox</key>
  <true/>
  <key>com.apple.security.files.user-selected.read-only</key>
  <true/>
</dict>
</plist>
`,
  },
  {
    name: "electron-hardened.js",
    content: `// Drop-in hardened Electron BrowserWindow webPreferences
export const hardenedWebPreferences = {
  contextIsolation: true,
  nodeIntegration: false,
  sandbox: true,
  webSecurity: true,
  allowRunningInsecureContent: false,
};
`,
  },
  {
    name: "launchagent-watcher.sh",
    content: `#!/bin/bash
set -euo pipefail
echo "=== User LaunchAgents ==="
ls -la "$HOME/Library/LaunchAgents" 2>/dev/null || true
echo "=== System LaunchAgents ==="
ls -la /Library/LaunchAgents 2>/dev/null || true
echo "=== Inspect app entitlements ==="
if [[ -n "\${1:-}" ]]; then
  codesign -dv --entitlements - "$1" 2>&1 || true
fi
`,
  },
  {
    name: "ci-macos-gate.mjs",
    content: `#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] || ".");
const files = [];
function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".git", "dist"].includes(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p);
    else if (/\\.(?:plist|entitlements|js|mjs|ts|sh|json)$/.test(ent.name)) files.push(p);
  }
}
walk(root);
const failures = [];
for (const file of files) {
  const txt = fs.readFileSync(file, "utf8");
  if (/com\\.apple\\.security\\.cs\\.disable-library-validation|com\\.apple\\.security\\.get-task-allow/.test(txt)) {
    failures.push({ file, rule: "TCC-02" });
  }
  if (/nodeIntegration\\s*:\\s*true|contextIsolation\\s*:\\s*false|sandbox\\s*:\\s*false/.test(txt)) {
    failures.push({ file, rule: "TCC-03" });
  }
}
console.log(JSON.stringify({ scanned: files.length, ok: failures.length === 0, failures }, null, 2));
if (failures.length) process.exit(1);
`,
  },
];
