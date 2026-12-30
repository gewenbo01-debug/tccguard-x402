export const PORT = Number(process.env.PORT || 3000);
export const SERVICE_ID = "io.github.gewenbo01-debug/tccguard-x402";
export const SERVICE_NAME = "TccGuard x402";
export const SERVICE_VERSION = "1.0.0";
export const CANONICAL_URL = "https://tccguard.psyverse.fun";
export const HUB_URL = "https://sovereign-ai.psyverse.fun";
export const PAYMENT_PORTAL = "https://psyverse.fun/payment";
export const PAYPAL_URL = "https://paypal.me/gewenbo888/19";
export const GITHUB_REPO_URL = "https://github.com/gewenbo01-debug/tccguard-x402";
export const GLAMA_CONNECTOR_URL = "https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/tccguard-x402";
export const GLAMA_BADGE_URL = "https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/tccguard-x402/badges/score.svg";

export const PAY_TO_ADDRESS = "0x240C74A953Fc04Fe8cD713c68b53e94d9b449F8C";
export const BASE_USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
export const FACILITATOR_URL = process.env.X402_FACILITATOR_URL || "https://facilitator.payapi.network";

export const TCCGUARD_SIGNING_SECRET =
  process.env.TCCGUARD_SIGNING_SECRET || "tccguard-x402-v1-hmac-signing-key-gewenbo";

export const PRICING = {
  auditUsd: 0.002,
  auditAtomic: "2000",
  hardenUsd: 0.003,
  hardenAtomic: "3000",
  tcoUsd: 0.002,
  tcoAtomic: "2000",
  fixturesUsd: 0.002,
  fixturesAtomic: "2000",
  kitUsd: 19,
};

export const EVM_PAYMENT_CHAINS = {
  base: {
    id: "base",
    chainId: 8453,
    name: "Base Mainnet",
    rpc: process.env.BASE_RPC_URL || "https://base-rpc.publicnode.com",
    tokens: { USDC: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" },
    decimals: 6,
    explorer: "https://basescan.org/tx/",
  },
  arbitrum: {
    id: "arbitrum",
    chainId: 42161,
    name: "Arbitrum One",
    rpc: process.env.ARBITRUM_RPC_URL || "https://arbitrum-one-rpc.publicnode.com",
    tokens: {
      USDC: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      USDT: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
    },
    decimals: 6,
    explorer: "https://arbiscan.io/tx/",
  },
  polygon: {
    id: "polygon",
    chainId: 137,
    name: "Polygon PoS",
    rpc: process.env.POLYGON_RPC_URL || "https://polygon-bor-rpc.publicnode.com",
    tokens: {
      USDC: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
      USDT: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F",
    },
    decimals: 6,
    explorer: "https://polygonscan.com/tx/",
  },
  ethereum: {
    id: "ethereum",
    chainId: 1,
    name: "Ethereum Mainnet",
    rpc: process.env.ETH_RPC_URL || "https://ethereum-rpc.publicnode.com",
    tokens: {
      USDC: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
      USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
    },
    decimals: 6,
    explorer: "https://etherscan.io/tx/",
  },
  optimism: {
    id: "optimism",
    chainId: 10,
    name: "Optimism",
    rpc: process.env.OPTIMISM_RPC_URL || "https://mainnet.optimism.io",
    tokens: {
      USDC: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85",
      USDT: "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58",
    },
    decimals: 6,
    explorer: "https://optimistic.etherscan.io/tx/",
  },
};

export const SAMPLE_SCENARIOS = [
  { mode: "audit", scenario: "coding_test_fda_trap", label: "Coding-Test App Demanding Full Disk Access + SSH Read (BLOCK)" },
  { mode: "harden", scenario: "coding_test_fda_trap", label: "Synthesize Apple sandbox-exec Seatbelt + Hardened Entitlements" },
  { mode: "audit", scenario: "electron_unsandboxed_app", label: "Electron App: nodeIntegration + LaunchAgent + Keychain Read (BLOCK)" },
  { mode: "audit", scenario: "sparkle_http_and_quarantine_bypass", label: "Unsigned Auto-Updater + xattr Quarantine Bypass + Webhook (BLOCK)" },
  { mode: "audit", scenario: "hardened_macos_bundle", label: "Hardened Runtime + App Sandbox + Strict TCC Scope (PASS)" },
  { mode: "tco", scenario: "tcc_tco_roi", label: "Jamf Protect / Kandji ($8-$15/Mac/mo) vs TccGuard Savings" },
];

export const TCCGUARD_GUIDES = [
  {
    slug: "coding-test-full-disk-access-risks",
    title: "Should You Grant Full Disk Access for a Coding Test App on macOS? Audit Checklist",
    description:
      "Inspect why desktop coding-test and proctoring binaries ask for Full Disk Access, Screen Recording, and Accessibility, and isolate them without exposing ~/.ssh or Keychains.",
    summary:
      "Technical interviews increasingly ask candidates to run closed-source assessment binaries that demand Screen Recording, Accessibility, and Full Disk Access before showing a single question. Granting kTCCServiceSystemPolicyAllFiles lets any subprocess read ~/.ssh, ~/.aws, browser cookies, and Mail outside the app sandbox. TccGuard audits plist entitlements and installer scripts in under 5ms and emits a scoped Apple sandbox-exec profile.",
    competitor: "Enterprise Mac MDM & Endpoint DLP (Jamf Protect / Kandji / Kolide $8-$15/Mac/mo)",
    competitorRule:
      "Choose Jamf Protect or Kandji if your IT fleet requires company-wide MDM device enrollment, FileVault escrow, and OS patch enforcement; choose TccGuard when individual engineers, security teams, or CI pipelines want zero-enrollment <5ms static inspection of plists, Electron configs, and Seatbelt isolation rules.",
    pitfalls: [
      "Full Disk Access (kTCCServiceSystemPolicyAllFiles) overrides macOS TCC protection across ~/Library/Messages, Safari/Chrome cookies, Time Machine backups, and ~/.ssh keys.",
      "Combining Accessibility (AXIsProcessTrusted) with Screen Recording lets a closed-source proctor log keystrokes across password managers and capture unrelated windows.",
      "Running a vendor installer as root or clicking through 'Allow in Background' installs LaunchAgents that outlive a 90-minute coding interview.",
    ],
    rows: [
      ["Setup & Seat Cost", "$0/mo self-hosted ($19 MIT kit or $0.002/call)", "$8-$15/Mac/month plus MDM enrollment minimum"],
      ["Full Disk Access Audit", "Flags FDA, ScreenCapture & AX hooks in <5ms (TCC-01/07)", "Alerts only after fleet agent enrollment & sensor install"],
      ["Seatbelt Isolation Output", "Generates ready-to-run sandbox-exec .sb confinement profile", "Blocks apps globally rather than per-directory Seatbelt"],
      ["Privacy Footprint", "100% offline CLI & stdio MCP, zero telemetry upload", "Continuous endpoint telemetry streamed to vendor cloud"],
    ],
    faqs: [
      {
        q: "Does a legitimate coding test ever need Full Disk Access on macOS?",
        a: "Rarely. Standard browser or screen-share assessments only use WebRTC screen sharing or macOS Screen Recording. Full Disk Access grants broad filesystem bypass across SSH keys, cloud credentials, and personal databases.",
      },
      {
        q: "How can I inspect what a macOS .app demands before granting TCC permissions?",
        a: "Run codesign -dv --entitlements - /Applications/Target.app, inspect Contents/Info.plist for NS*UsageDescription keys, and pipe the output into TccGuard to flag disable-library-validation or sensitive path reads.",
      },
      {
        q: "Does creating a separate macOS Standard User protect my main ~/.ssh keys?",
        a: "A separate unprivileged macOS user isolates your main home directory, provided you do not grant Full Disk Access or install system-wide LaunchDaemons with an administrator password.",
      },
      {
        q: "Can Apple sandbox-exec isolate an untrusted binary or assessment CLI?",
        a: "Yes. Even though sandbox-exec is marked deprecated for third-party App Store distribution, macOS still ships and enforces Seatbelt profiles for local terminal confinement to a single scratch directory.",
      },
      {
        q: "What is inside the $19 TccGuard MIT kit vs the $0.002 Base USDC API?",
        a: "The $0.002 Base USDC x402 endpoint audits artifacts per call, while the $19 one-time MIT kit delivers all 8 self-hosted files including the plist/Electron scanner, Seatbelt .sb generator, LaunchAgent watcher, and pre-flight bash inspector.",
      },
    ],
  },
  {
    slug: "macos-tcc-entitlements-audit",
    title: "TccGuard vs Kolide & Santa: Auditing macOS Entitlements & Info.plist Before Execution",
    description:
      "Detect com.apple.security.cs.disable-library-validation, get-task-allow, dyld injection, and overbroad NSUsageDescription keys in CI and local macOS builds.",
    summary:
      "Misconfigured Xcode or Electron entitlements silently strip Hardened Runtime protections and expose macOS developer machines to dylib hijacking and unauthorized TCC inheritance. TccGuard validates Info.plist, entitlements.plist, and build scripts against TCC-01 and TCC-02 before notarization or local execution.",
    competitor: "Kolide Device Trust & Google Santa ($6-$12/Mac/mo or kernel/ESF daemon)",
    competitorRule:
      "Choose Kolide or Santa if you operate a managed corporate endpoint fleet requiring EndpointSecurity framework execution blocking; choose TccGuard for zero-daemon CI/CD plist verification, notarization pre-flight checks, and fast ad-hoc app vetting.",
    pitfalls: [
      "Shipping com.apple.security.get-task-allow=true in a release build lets any local process attach via LLDB and inherit the app's granted camera or screen TCC permissions.",
      "Enabling com.apple.security.cs.disable-library-validation together with allow-dyld-environment-variables turns a trusted signed app into a trivial DYLD_INSERT_LIBRARIES TCC proxy.",
      "Omitting or copying boilerplate NSAppleEventsUsageDescription and NSSystemAdministrationUsageDescription strings triggers unexpected macOS Automation prompts.",
    ],
    rows: [
      ["Entitlement Bypass Rules", "Catches dyld-env, disable-library-validation & get-task-allow", "Focuses on runtime binary hash allowlisting"],
      ["Build-Time CI Gate", "Runs in <5ms in GitHub Actions or macOS runners", "Requires macOS EndpointSecurity system extension"],
      ["Hardened Plist Generation", "Emits minimal App Sandbox + Hardened Runtime XML", "Reports posture failures without emitting fixed XML"],
      ["Licensing Model", "$19 one-time MIT kit or $0.002/call x402 API", "Recurring per-device SaaS billing or fleet ops overhead"],
    ],
    faqs: [
      {
        q: "Why is com.apple.security.cs.disable-library-validation dangerous alongside TCC grants?",
        a: "If an app has Screen Recording or Full Disk Access and disables library validation, an unprivileged script can load an unsigned third-party dylib or plugin inside that process and inherit its TCC privileges.",
      },
      {
        q: "How do I extract entitlements from any downloaded .app bundle on macOS?",
        a: "Execute codesign -d --entitlements :- /Path/To/App.app in Terminal and pass the printed XML plist to tccguard-x402 --audit.",
      },
      {
        q: "Does TccGuard require Full Disk Access itself to audit other apps?",
        a: "No. TccGuard inspects plist XML, Electron source/configs, entitlements output, and install scripts you explicitly pass via stdin, file path, or MCP tool arguments without touching TCC.db.",
      },
      {
        q: "Why should release builds never include get-task-allow?",
        a: "get-task-allow permits debugger attachment, allowing external tools to inject code into the running process and bypass notarization and Hardened Runtime guarantees.",
      },
      {
        q: "Can AI coding agents call TccGuard before executing local scripts?",
        a: "Yes. Connect https://tccguard.psyverse.fun/mcp or npx -y github:gewenbo01-debug/tccguard-x402 --stdio so agents audit plist and shell artifacts before running them.",
      },
    ],
  },
  {
    slug: "sandbox-exec-isolate-untrusted-apps",
    title: "Isolating Untrusted Coding-Test & AI Agent Binaries with macOS sandbox-exec Seatbelt",
    description:
      "Confine third-party CLIs, coding assessment apps, and local MCP servers to a single scratch folder while blocking ~/.ssh, ~/.aws, and ~/Library/Keychains.",
    summary:
      "Developers routinely install unfamiliar npm packages, MCP runners, and interview assessment binaries straight into their primary macOS user session where ~/.ssh, ~/.aws, and browser session cookies sit unencrypted. TccGuard audits startup scripts and synthesizes tailored Apple sandbox-exec (.sb) Seatbelt profiles in one command.",
    competitor: "Full macOS Virtual Machines (UTM / Tart / Parallels $99/yr)",
    competitorRule:
      "Choose a full macOS VM like Tart or Parallels if an interview app enforces hardware DRM, kernel checks, or GUI installer isolation; choose TccGuard's Seatbelt profile generator for instant sub-second filesystem and credential confinement on native CLIs and Electron runners.",
    pitfalls: [
      "Running untrusted npm or Python scripts directly in $HOME grants immediate read access to ~/.aws/credentials, ~/.ssh/id_ed25519, and .env files across all repos.",
      "Passing --no-sandbox or disabling macOS quarantine via xattr -dr com.apple.quarantine removes Gatekeeper notarization verification.",
      "Forgetting to deny ~/Library/Application Support/Google/Chrome lets local scripts extract active OAuth session cookies without triggering any TCC prompt.",
    ],
    rows: [
      ["Launch Overhead", "<50ms native sandbox-exec Seatbelt wrapper", "30-90 seconds to boot a 40 GB macOS VM image"],
      ["Credential Path Blocks", "Explicitly denies ~/.ssh, ~/.aws, Keychains & Chrome profiles", "Requires configuring shared-folder isolation manually"],
      ["Disk Footprint", "Zero extra disk images (<20 KB policy + MIT script)", "30-60 GB per snapshot VM image"],
      ["Cost", "$0/mo CLI / $19 MIT kit / $0.003 x402 synthesize", "$99/yr desktop virtualization license or cloud runner bill"],
    ],
    faqs: [
      {
        q: "Does macOS still support sandbox-exec Seatbelt profiles on Apple Silicon?",
        a: "Yes. Apple Silicon Macs on modern macOS still execute sandbox-exec -f profile.sb for local process confinement, though Apple recommends App Sandbox entitlements for distributed apps.",
      },
      {
        q: "Which directories are NOT protected by macOS TCC without Full Disk Access?",
        a: "TCC protects Desktop, Documents, Downloads, Mail, and Messages, but standard unprivileged processes can still read ~/.ssh, ~/.aws, ~/.kube, ~/.npmrc, and ~/.zshrc unless sandboxed!",
      },
      {
        q: "What paths does TccGuard deny by default in its generated Seatbelt profile?",
        a: "TccGuard denies file-read and file-write to ~/.ssh, ~/.aws, ~/.gnupg, ~/.kube, ~/Library/Keychains, ~/Library/Messages, ~/Library/Application Support/Google/Chrome, and /Library/Application Support/com.apple.TCC.",
      },
      {
        q: "Can TccGuard audit a repo directory offline before running npm install?",
        a: "Yes. Run npx -y github:gewenbo01-debug/tccguard-x402 --scan-dir ./target-repo to check install hooks, plist manifests, and credential-harvesting paths with zero network calls.",
      },
      {
        q: "When should I still spin up a clean macOS VM instead of sandbox-exec?",
        a: "Use a dedicated macOS VM or wipeable spare Mac whenever a proctored assessment requires GUI Screen Recording, Accessibility, or signed .pkg root installation.",
      },
    ],
  },
  {
    slug: "electron-nodeintegration-privacy-audit",
    title: "Auditing Electron Desktop Apps for nodeIntegration, preload Leaks & Hidden TCC Escalation",
    description:
      "Catch nodeIntegration: true, contextIsolation: false, sandbox: false, and overbroad Electron permissions before shipping or running desktop wrappers.",
    summary:
      "Many coding-test clients and AI desktop tools wrap webviews inside Electron, where a single insecure BrowserWindow configuration bridges remote web JavaScript directly to Node.js child_process and local filesystem access. TccGuard inspects Electron main/preload files under rule TCC-03 and emits hardened BrowserWindow flags.",
    competitor: "Electronegativity / Manual Security Audit ($3,000+ consulting)",
    competitorRule:
      "Choose Electronegativity or a specialized desktop pentest if you need deep Chromium ASAR binary reverse engineering; use TccGuard in daily PR checks and MCP workflows to block unsafe BrowserWindow flags, Sparkle HTTP updaters, and TCC harvesting paths automatically.",
    pitfalls: [
      "Setting nodeIntegration: true or contextIsolation: false lets any third-party script or XSS inside the renderer spawn bash and read ~/.ssh.",
      "Setting webSecurity: false disables same-origin policy and exposes internal localhost APIs or OAuth callbacks to loaded pages.",
      "Exposing unrestricted ipcRenderer.send wrappers in preload.js lets compromised pages trigger privileged native macOS dialogs.",
    ],
    rows: [
      ["Electron Flag Detection", "Flags nodeIntegration, contextIsolation & sandbox:false (TCC-03)", "Manual AST setup or multi-thousand-dollar audit engagement"],
      ["macOS Entitlement Synergy", "Cross-checks Electron flags with entitlements & Sparkle HTTP", "Treats webview flags in isolation from macOS TCC"],
      ["Drop-In Fix Synthesis", "Outputs hardened BrowserWindow + minimal entitlements.plist", "Lists warnings without ready-to-paste macOS plist"],
      ["Turnaround", "<5ms deterministic CLI & MCP tool", "Days of consulting or manual code review"],
    ],
    faqs: [
      {
        q: "Why does sandbox: false in Electron matter on macOS?",
        a: "Disabling Chromium's renderer sandbox gives compromised renderer processes direct OS syscall access and removes defense-in-depth between loaded web assets and local files.",
      },
      {
        q: "Can a remote coding-test page inherit the Electron host app's Screen Recording TCC grant?",
        a: "Yes. All webviews and child processes spawned by the Electron main process share the parent app bundle's macOS TCC permissions unless strictly isolated.",
      },
      {
        q: "What BrowserWindow webPreferences should every macOS Electron app enforce?",
        a: "Always enforce contextIsolation: true, nodeIntegration: false, sandbox: true, webSecurity: true, and allowRunningInsecureContent: false, exposing only narrow typed channels via contextBridge.",
      },
      {
        q: "Does TccGuard detect insecure Sparkle auto-updaters too?",
        a: "Yes. Rule TCC-09 flags plaintext http:// SUFeedURL endpoints and missing SUPublicEDKey EdDSA signature verification in macOS plists.",
      },
      {
        q: "How do I run TccGuard against an unpacked Electron app directory?",
        a: "Run npx -y github:gewenbo01-debug/tccguard-x402 --scan-dir ./Resources/app to audit main.js, preload.js, Info.plist, and package hooks offline.",
      },
    ],
  },
  {
    slug: "launchagents-persistence-check-macos",
    title: "Detecting Silent macOS LaunchAgents, Shell Profile Edits & Post-Install Persistence",
    description:
      "Audit ~/Library/LaunchAgents plists, .zshrc modifications, and curl-to-bash installers before a coding tool or trial binary embeds background daemons.",
    summary:
      "Even after you close or uninstall a desktop coding assessment or developer utility, leftover LaunchAgents plists or ~/.zshrc hooks can silently re-launch background processes on login. TccGuard's TCC-04 and TCC-06 rules scan plist XML and shell installers in 5ms to surface persistence and covert exfiltration before execution.",
    competitor: "KnockKnock / Objective-See Suite (Manual GUI Post-Mortem)",
    competitorRule:
      "Choose Objective-See's KnockKnock and LuLu if you want interactive post-install GUI inspection and outbound firewall prompts on your Mac; pair them with TccGuard to pre-audit plist files, .pkg postinstall scripts, and agent configs before anything executes.",
    pitfalls: [
      "LaunchAgents with RunAtLoad=true and KeepAlive=true pointing to hidden ~/.local or /tmp scripts restart immediately even after kill -9.",
      "Installer scripts appending PATH exports or alias overrides to ~/.zshrc or ~/.zprofile hijack future sudo and ssh invocations.",
      "Pipe-to-shell commands (curl -sL ... | bash) coupled with xattr -dr com.apple.quarantine silently bypass macOS Gatekeeper checks.",
    ],
    rows: [
      ["Pre-Execution Detection", "Scans plists & install scripts BEFORE execution (TCC-04/06/09)", "Detects persistence only after the binary has already run"],
      ["Webhook & Exfil Catch", "Flags Discord/Telegram/raw-IP exfiltration payloads (TCC-10)", "Requires pairing separate network firewall logs"],
      ["CI & Agent Automation", "JSON output, exit code 1, stdio MCP & $0.002 x402 API", "Interactive desktop GUI requiring manual clicks"],
      ["Self-Hosted License", "$19 MIT 8-file kit for teams & automated workflows", "Individual interactive macOS GUI utility"],
    ],
    faqs: [
      {
        q: "Where do macOS apps typically hide background persistence items?",
        a: "User-level background agents live in ~/Library/LaunchAgents/*.plist, system-wide daemons in /Library/LaunchAgents and /Library/LaunchDaemons, and shell hooks in ~/.zshrc, ~/.zprofile, and ~/.bash_profile.",
      },
      {
        q: "How does TccGuard distinguish a normal LaunchAgent from a suspicious one?",
        a: "Rule TCC-04 flags RunAtLoad or KeepAlive entries paired with /tmp paths, hidden dotfiles, osascript, curl/sh one-liners, or scripts referencing sensitive credential directories.",
      },
      {
        q: "Why does TCC-09 flag xattr -dr com.apple.quarantine?",
        a: "Stripping the com.apple.quarantine extended attribute disables macOS Gatekeeper first-launch notarization and malware checks on downloaded binaries.",
      },
      {
        q: "Can TccGuard inspect a macOS .pkg postinstall script?",
        a: "Yes. Expand the package cleanly with pkgutil --expand target.pkg /tmp/pkg-inspect without installing it, then run tccguard-x402 --scan-dir /tmp/pkg-inspect.",
      },
      {
        q: "What exit code does the TccGuard CLI return when persistence or FDA risks are found?",
        a: "It returns exit code 1 with verdict BLOCK and line-numbered JSON findings, making it ready for automated pre-install checks and CI gates.",
      },
    ],
  },
];
