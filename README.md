# TccGuard x402 · macOS TCC, Entitlements & Desktop App Sandbox Firewall

Deterministic sub-5ms firewall catching excessive macOS TCC permissions (`Full Disk Access`, `Screen Recording`, `Accessibility`), dangerous entitlements (`disable-library-validation`, `get-task-allow`, `allow-dyld-environment-variables`), unsandboxed Electron flags, silent `LaunchAgents` persistence, and `~/.ssh`/Keychain harvesting in coding-test apps, desktop AI tools, and `.pkg` installers.

[![Glama MCP Connector](https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/tccguard-x402/badge.svg)](https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/tccguard-x402)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-gewenbo01-debug-tccguard-x402-e27dc21a/badge.svg)](https://www.tensorblock.co/mcp/servers/github-gewenbo01-debug-tccguard-x402-e27dc21a)


## Links

- **Live Web & Interactive Auditor:** [tccguard.psyverse.fun](https://tccguard.psyverse.fun)
- **Streamable HTTP MCP:** `https://tccguard.psyverse.fun/mcp`
- **x402 Discovery:** [tccguard.psyverse.fun/.well-known/x402.json](https://tccguard.psyverse.fun/.well-known/x402.json)
- **OpenAPI 3.1:** [tccguard.psyverse.fun/openapi.json](https://tccguard.psyverse.fun/openapi.json)
- **All-114-Kit Sovereign Bundle ($59):** [sovereign-ai.psyverse.fun](https://sovereign-ai.psyverse.fun)

## Paid x402 Endpoints (Base USDC `eip155:8453`)

- `POST /api/tcc/audit` — `$0.002` (10-rule audit across `Info.plist`, `entitlements.plist`, Electron config, `LaunchAgents`, and install scripts)
- `POST /api/tcc/harden` — `$0.003` (emit least-privilege Hardened Runtime `entitlements.plist`, Apple `sandbox-exec` Seatbelt `.sb` profile, and `codesign` preflight script)
- `POST /api/tcc/tco` — `$0.002` (compare Jamf Protect / Kandji / Kolide `$8–$15/Mac/mo` MDM DLP against `$0/mo` self-hosted TccGuard)
- `GET /api/tcc/fixtures` — `$0.002` (4 calibrated macOS TCC & coding-test chaos fixtures)

## Zero-Network CLI & Local stdio MCP

```bash
npx -y github:gewenbo01-debug/tccguard-x402 --scan-dir ./macos-app
npx -y github:gewenbo01-debug/tccguard-x402 --harden --sample
npx -y github:gewenbo01-debug/tccguard-x402 --stdio
```
