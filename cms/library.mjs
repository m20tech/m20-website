// The brand asset library: every reusable icon, illustration, logo, and
// background, grouped into collections. The build turns this into
// /library/library.json and the icon SVGs, scripts/design-artifacts.mjs into
// the searchable gallery (an Atlassian Artifact), and scripts/design-docs.mjs
// into the "Icon & Graphics Library" Confluence page. See "Asset library" in design.md.
//
// A collection is either a folder (`dir`, every file in it is an asset) or an
// explicit `files` list (for assets that sit loose in assets/). Files with the
// same basename and different extensions (gear.svg + gear.png) are one asset
// with two formats.
//
// `items` adds a title, search tags, and a note per asset, keyed by basename.
// An asset with no entry still shows up (titled from its filename), but
// `npm run library:check` lists it so its tags get filled in. Entries for
// files that don't exist fail the build.

export const LIBRARY = [
  {
    id: "icons",
    label: "Icons",
    dir: "cms/icons",
    kind: "icon",
    description:
      "Line icons: 24×24 (or 32×32) viewBox, stroke only, 2px stroke, round caps and joins. " +
      "Brand red on light backgrounds, white or gold on dark.",
    usage:
      "Use for icon badges, slides, docs, Jira/Confluence emoji, and anywhere a small glyph is needed. " +
      "Pick a color and size in the gallery to download an SVG or PNG. Most icons also have a Spot version.",
    items: {
      alert: { title: "Alert", tags: ["warning", "attention", "risk", "exception", "issue", "needs attention"] },
      bolt: { title: "Bolt", tags: ["lightning", "fast", "speed", "automation", "power", "energy"] },
      "calendar-check": { title: "Calendar with check", tags: ["schedule", "tasks", "due date", "recurring", "deadline", "planning"] },
      chat: { title: "Chat", tags: ["conversation", "message", "support", "talk", "comments", "rovo chat"] },
      checklist: { title: "Checklist", tags: ["tasks", "todo", "list", "done", "requirements", "audit"] },
      "cloud-bolt": { title: "Cloud bolt", tags: ["cloud", "migration", "power", "saas", "performance"] },
      cycle: { title: "Cycle", tags: ["loop", "continuous", "iteration", "optimization", "refresh", "lifecycle"] },
      "document-clock": { title: "Document with clock", tags: ["history", "pending", "schedule", "timesheet", "deadline", "sla"] },
      gear: { title: "Gear", tags: ["settings", "configuration", "admin", "cog", "custom development", "engineering"] },
      "globe-nodes": { title: "Globe with nodes", tags: ["network", "integration", "connected", "global", "teamwork graph"] },
      globe: { title: "Globe", tags: ["world", "web", "international", "internet", "website"] },
      invoice: { title: "Invoice", tags: ["billing", "finance", "receipt", "licensing", "purchase", "quote"] },
      "invoice-overdue": { title: "Overdue invoice", tags: ["billing", "past due", "unpaid", "collections", "finance", "reminder"] },
      layers: { title: "Layers", tags: ["stack", "platform", "architecture", "products", "tiers"] },
      "org-chart-small": { title: "Org chart (small)", tags: ["hierarchy", "structure", "team", "organization", "reporting"] },
      "org-chart": { title: "Org chart", tags: ["hierarchy", "structure", "team", "organization", "reporting"] },
      "price-tag": { title: "Price tag", tags: ["quote", "pricing", "cost", "sales", "offer", "atlassian quote"] },
      search: { title: "Search", tags: ["find", "magnifier", "discover", "lookup", "rovo search"] },
      sparkles: { title: "Sparkles", tags: ["ai", "rovo", "magic", "new", "smart", "generate"] },
      sync: { title: "Sync", tags: ["refresh", "integration", "update", "two-way", "exchange", "migration"] },
      "team-add": { title: "Add team member", tags: ["people", "onboarding", "users", "invite", "staffing"] },
      "team-flag": { title: "Team with flag", tags: ["people", "goal", "milestone", "leadership", "project team"] },
      "team-partner": { title: "Team partnership", tags: ["people", "collaboration", "partner", "handshake", "together"] },
      ticket: { title: "Ticket", tags: ["work item", "request", "jira", "issue", "service desk", "order"] },
      window: { title: "App window", tags: ["browser", "ui", "application", "screen", "web app", "portal"] },
    },
  },
  {
    id: "jira-priority",
    label: "Jira priority icons",
    dir: "assets/icons/jira-priority",
    files: ["16", "32", "48"].flatMap((size) =>
      ["upcoming", "active", "at-risk", "critical", "overdue"].map((p) => `assets/icons/jira-priority/${size}/priority-${p}.png`),
    ),
    kind: "image",
    description:
      "Five line icons for Jira Resale ticket priorities, from least to most urgent: Upcoming, Active, At Risk, Critical, Overdue. " +
      "24×24 viewBox, 2.2px stroke, colors fixed. SVG plus transparent 16, 32, and 48px PNGs.",
    usage:
      "Jira priority icons (shown at 16px). Each icon passes 3:1 contrast on Jira's light and dark themes and has its own shape, " +
      "so the set works without color. Don't recolor them, and don't use them as general-purpose icons. See Jira priority icons in the design system.",
    items: {
      "priority-upcoming": {
        title: "Priority: Upcoming",
        tags: ["jira", "priority", "upcoming", "scheduled", "clock", "green", "resale", "renewal"],
        note: "Least urgent. Green #2F9460 ring with clock hands.",
      },
      "priority-active": {
        title: "Priority: Active",
        tags: ["jira", "priority", "active", "in progress", "live", "blue", "resale"],
        note: "Blue #3D7BC4 ring with a center dot.",
      },
      "priority-at-risk": {
        title: "Priority: At Risk",
        tags: ["jira", "priority", "at risk", "warning", "triangle", "amber", "orange", "resale"],
        note: "Deep amber #C27512 warning triangle. Uses the deep amber, not the gold accent, which fails contrast on white.",
      },
      "priority-critical": {
        title: "Priority: Critical",
        tags: ["jira", "priority", "critical", "urgent", "diamond", "red", "resale"],
        note: "Red #E0533F diamond with an exclamation mark.",
      },
      "priority-overdue": {
        title: "Priority: Overdue",
        tags: ["jira", "priority", "overdue", "past due", "late", "exclamation", "deep red", "resale"],
        note: "Most urgent, and the only solid icon in the set: deep red #7A1E15 disc with a paper exclamation mark, plus a thin paper ring that outlines it on dark themes.",
      },
    },
  },
  {
    id: "spots",
    label: "Spot illustrations",
    dir: "assets/artwork/spots",
    kind: "artwork",
    description: "240×240 spot art: a line icon on the red-tint circle with a gold sparkle. PNG export is 480×480, transparent.",
    usage: "Top of index cards (shown at 96px), slide section markers, newsletter section entry points. Always decorative.",
    items: {
      bolt: { title: "Bolt", tags: ["lightning", "fast", "automation", "power"] },
      chat: { title: "Chat", tags: ["conversation", "support", "message"] },
      checklist: { title: "Checklist", tags: ["tasks", "todo", "done", "requirements"] },
      "cloud-bolt": { title: "Cloud bolt", tags: ["cloud", "migration", "saas"] },
      collaboration: { title: "Collaboration", tags: ["team", "people", "together", "case study", "intranet"] },
      "dashboard-health": { title: "Dashboard health", tags: ["gauge", "meter", "kpi", "status", "jira dashboard", "case study"] },
      "document-clock": { title: "Document with clock", tags: ["history", "schedule", "deadline", "sla"] },
      gear: { title: "Gear", tags: ["settings", "configuration", "custom development"] },
      "globe-nodes": { title: "Globe with nodes", tags: ["network", "integration", "teamwork graph"] },
      globe: { title: "Globe", tags: ["world", "web", "website"] },
      "intranet-events": { title: "Intranet events", tags: ["calendar", "event list", "confluence", "intranet", "case study"] },
      invoice: { title: "Invoice", tags: ["billing", "finance", "licensing"] },
      layers: { title: "Layers", tags: ["stack", "platform", "architecture"] },
      "org-chart-small": { title: "Org chart (small)", tags: ["hierarchy", "team", "organization"] },
      "org-structure": { title: "Org structure", tags: ["hierarchy", "team", "organization", "case study"] },
      search: { title: "Search", tags: ["find", "discover", "rovo search"] },
      sparkles: { title: "Sparkles", tags: ["ai", "rovo", "smart", "new"] },
      sync: { title: "Sync", tags: ["refresh", "integration", "migration"] },
      "team-add": { title: "Add team member", tags: ["people", "onboarding", "users"] },
      "team-partner": { title: "Team partnership", tags: ["people", "partner", "collaboration"] },
      "transformation-loop": { title: "Transformation loop", tags: ["cycle", "change", "iteration", "case study", "dashboard"] },
      window: { title: "App window", tags: ["browser", "ui", "application", "portal"] },
    },
  },
  {
    id: "covers",
    label: "Covers",
    dir: "assets/artwork/covers",
    kind: "artwork",
    description: "1200×630 dark cover art. The SVG is the page hero background; the PNG is the social share image.",
    usage: "Case study heroes, social share images, slide title backgrounds, newsletter headers.",
    items: {
      "intranet-transformation": { title: "Intranet transformation", tags: ["confluence", "intranet", "before and after", "refined", "case study", "hero"] },
      "jira-executive-dashboard": { title: "Jira executive dashboard", tags: ["jira", "dashboard", "kpi", "rag", "reporting", "case study", "hero"] },
      "claude-context-layer": { title: "Claude context layer", tags: ["claude", "ai", "context", "guardrails", "jira", "confluence", "hero"] },
      "org-wide-plugin": { title: "Org-wide plugin", tags: ["claude", "plugin", "rollout", "permissions", "deployment", "hero"] },
      "meetings-to-status": { title: "Meetings to status", tags: ["claude", "learning loop", "meetings", "status", "reporting", "hero"] },
      "ticket-to-change": { title: "Ticket to change", tags: ["claude code", "jira", "ticket", "development", "git", "hero"] },
    },
  },
  {
    id: "illustrations",
    label: "Illustrations",
    dir: "assets/artwork/illustrations",
    kind: "artwork",
    description: "1200×800 explanatory illustrations on paper. PNG export is 2400×1600.",
    usage: "Half of a two-column section beside the text it explains; slides and proposals. Needs alt text.",
    items: {
      "confluence-intranet-layers": { title: "Confluence intranet layers", tags: ["confluence", "intranet", "architecture", "isometric", "layers", "refined"] },
      "prototype-to-production": { title: "Prototype to production", tags: ["pipeline", "ci/cd", "delivery", "phases", "security review", "jira"] },
    },
  },
  {
    id: "app-icons",
    label: "App icons",
    dir: "assets/artwork/app-icons",
    kind: "artwork",
    description:
      "512×512 app icons: a glyph on a rounded tile whose ground shows the type " +
      "(red gradient = app, ink with glow = agent, paper = plugin). PNG export is 1024×1024.",
    usage:
      "One per M20 app, agent, or plugin: its Confluence parent page, the Apps and Shared Agents Index, " +
      "decks, and Atlassian/Slack emoji. Not for topics or features — use icons and spots for those.",
    items: {
      "agent-policies": { title: "M20 Agent Policies", tags: ["app icon", "plugin", "policies", "claude code", "agents", "clipboard"], note: "Plugin: m20tech/m20-agent-policies." },
      "cllife-approvals": { title: "CL Life Approvals", tags: ["app icon", "app", "forge", "approvals", "jsm", "shield"], note: "App: m20tech/cllife-approvals (client app for CL Life)." },
      "m20-intelligence": { title: "M20 Intelligence", tags: ["app icon", "agent", "rovo", "search", "reports", "jobs"], note: "Agent: m20tech/m20-intelligence." },
      "registrations": { title: "M20 Registrations", tags: ["app icon", "app", "forge", "registrations", "apc", "calendar", "refresh"], note: "App: m20tech/registrations." },
      "reselling-tools": { title: "M20 Reselling Tools", tags: ["app icon", "app", "forge", "reselling", "quotes", "invoicing", "price tag"], note: "App: m20tech/reselling." },
    },
  },
  {
    id: "slide-corners",
    label: "Slide corner art",
    dir: "assets/slides/corners",
    kind: "image",
    description:
      "1360×600 transparent PNGs: faint brand-red line art that fades out from the top-right corner. " +
      "One motif per deck section.",
    usage:
      "Place at 680×300 pt in the top-right corner of a 16:9 slide (1440×810 pt), sent to the back so " +
      "cards and text cover it and it only shows in empty space. Use one motif across all slides of a section.",
    items: {
      "agentic-workflows": { title: "Agentic workflows", tags: ["slide", "corner", "workflow", "process", "handoff", "agents"] },
      "ai-governance": { title: "AI governance", tags: ["slide", "corner", "governance", "shield", "security", "policy"] },
      "agentic-automation": { title: "Agentic automation", tags: ["slide", "corner", "automation", "gears", "document", "deterministic"] },
      "knowledge-management": { title: "Knowledge management", tags: ["slide", "corner", "knowledge", "pages", "docs", "confluence"] },
      "continuous-learning": { title: "Continuous learning", tags: ["slide", "corner", "learning", "loop", "rings", "feedback"] },
      "claude-atlassian": { title: "Claude + Atlassian", tags: ["slide", "corner", "layers", "platform", "claude", "teamwork graph"] },
      "ai-stack": { title: "AI stack", tags: ["slide", "corner", "stack", "layers", "forge", "architecture"] },
      "co-sell": { title: "Co-sell", tags: ["slide", "corner", "partnership", "co-sell", "overlap", "atlassian"] },
    },
  },
  {
    id: "brand",
    label: "Logo & badges",
    files: ["assets/logo.png", "assets/atlassian-gold.png"],
    kind: "image",
    description: "The M20 mark and the Atlassian Gold Solution Partner badge.",
    usage: "See Logo & lockup in the design system for sizing and embedding (web, email, PDF).",
    items: {
      logo: { title: "M20 logo mark", tags: ["logo", "brand", "mark", "favicon", "m20"], note: "300×300 transparent PNG in brand red. Works on light and dark backgrounds." },
      "atlassian-gold": {
        title: "Atlassian Gold Solution Partner badge",
        tags: ["atlassian", "partner", "badge", "gold", "solution partner"],
        note: "Follow Atlassian's partner badge guidelines. Don't recolor or crop.",
      },
    },
  },
  {
    id: "backgrounds",
    label: "Backgrounds",
    dir: "assets/backgrounds",
    files: ["assets/hero-network.jpg"],
    kind: "image",
    description: "Hero photography and its vector take, 1920×1080 video-call backgrounds, and 2560×1440 Gmail themes in the site palette.",
    usage: "Video-call backgrounds for Zoom, Meet, and Teams (the name-card versions have space for your name), Gmail themes, slide backgrounds, hero images.",
    items: {
      "hero-network": { title: "Hero network mesh", tags: ["hero", "photography", "network", "mesh", "dark", "red"], note: "Homepage hero. Pair with a left-to-right dark gradient for text." },
      "hero-network-mesh": {
        title: "Hero network mesh (vector)",
        tags: ["hero", "vector", "network", "mesh", "dark", "red", "glow", "svg"],
        note: "Vector take on the homepage hero photo, same 2752×1536 size. The SVG stays sharp at any size; its blur and glow are SVG filters, so use the PNG where filters don't render (email, some slide apps). Pair with a left-to-right dark gradient for text.",
      },
      "video-ink-network": { title: "Video background: ink network", tags: ["video call", "zoom", "teams", "meet", "dark", "network"] },
      "video-ink-minimal": { title: "Video background: ink minimal", tags: ["video call", "zoom", "teams", "meet", "dark", "minimal", "logo"] },
      "video-maroon": { title: "Video background: maroon", tags: ["video call", "zoom", "teams", "meet", "red", "maroon", "gradient"] },
      "video-paper": { title: "Video background: paper", tags: ["video call", "zoom", "teams", "meet", "light", "paper"] },
      "video-paper-optimization-cycle": { title: "Video background: optimization cycle", tags: ["video call", "zoom", "teams", "meet", "light", "optimization cycle"] },
      "video-ink-name-card": { title: "Video background: ink name card", tags: ["video call", "zoom", "teams", "meet", "dark", "name card", "template"], note: "Template: replace \"Your Name\" and \"Your Role\" before use." },
      "video-paper-name-card": { title: "Video background: paper name card", tags: ["video call", "zoom", "teams", "meet", "light", "name card", "template"], note: "Template: replace \"Your Name\" and \"Your Role\" before use." },
      "video-office-studio": { title: "Video background: studio office", tags: ["video call", "zoom", "teams", "meet", "office", "light", "window", "shelves"] },
      "video-office-lounge": { title: "Video background: lounge office", tags: ["video call", "zoom", "teams", "meet", "office", "dark", "bookshelf", "evening"] },
      "video-office-city": { title: "Video background: city office", tags: ["video call", "zoom", "teams", "meet", "office", "skyline", "window", "dusk"] },
      "video-office-ny-fall": { title: "Video background: NY home office, fall", tags: ["video call", "zoom", "teams", "meet", "office", "new york", "suburb", "fall", "autumn", "pumpkins", "turkey", "thanksgiving"] },
      "video-office-ny-winter": { title: "Video background: NY home office, winter", tags: ["video call", "zoom", "teams", "meet", "office", "new york", "suburb", "winter", "snow"] },
      "video-office-ny-spring": { title: "Video background: NY home office, spring", tags: ["video call", "zoom", "teams", "meet", "office", "new york", "suburb", "spring", "blossom"] },
      "video-office-ny-summer": { title: "Video background: NY home office, summer", tags: ["video call", "zoom", "teams", "meet", "office", "new york", "suburb", "summer"] },
      "video-office-ny-holiday": { title: "Video background: NY home office, holidays", tags: ["video call", "zoom", "teams", "meet", "office", "new york", "winter", "holiday", "christmas", "hanukkah", "menorah"], note: "Christmas and Hanukkah decorations; swap back to the winter version after the holidays." },
      "video-office-dallas": { title: "Video background: Dallas home office", tags: ["video call", "zoom", "teams", "meet", "office", "texas", "dallas", "suburb", "sunny"] },
      "gmail-ink": { title: "Gmail theme: ink", tags: ["gmail", "email", "theme", "wallpaper", "dark", "mesh"], note: "In Gmail, set Text background to Dark." },
      "gmail-paper": { title: "Gmail theme: paper", tags: ["gmail", "email", "theme", "wallpaper", "light", "mesh"], note: "In Gmail, set Text background to Light." },
      "gmail-ember": { title: "Gmail theme: ember", tags: ["gmail", "email", "theme", "wallpaper", "maroon", "red", "mesh"], note: "In Gmail, set Text background to Dark." },
    },
  },
  {
    id: "diagrams",
    label: "Diagrams",
    files: ["assets/optimization-cycle.jpg", "assets/rovo-connectors.png"],
    kind: "image",
    description: "Finished diagrams used on the site.",
    usage: "Slides, proposals, and pages that explain how M20 works.",
    items: {
      "optimization-cycle": { title: "Optimization Cycle", tags: ["cycle", "optimize", "train", "develop", "support", "services", "ring"], note: "Background matches paper #FAF7F4, so it needs no frame on paper." },
      "rovo-connectors": { title: "Rovo connectors", tags: ["rovo", "ai", "connectors", "integrations", "teamwork graph"] },
    },
  },
  {
    id: "products",
    label: "Atlassian product logos",
    dir: "assets/products",
    kind: "image",
    restricted: "Atlassian marks. We're permitted to use them; follow https://atlassian.design/components/logo/usage and attribute where possible.",
    description: "Official Atlassian product logos used on the site.",
    usage: "Product stack cards, slides, proposals. Never recolor or redraw them.",
    items: {
      jira: { title: "Jira", tags: ["atlassian", "jira", "product", "logo"], note: "Full-color lockup for light backgrounds." },
      "jira-inverse": { title: "Jira (for dark backgrounds)", tags: ["atlassian", "jira", "product", "logo", "dark background", "inverse"], note: "Wordmark in white, blue mark unchanged. Use on ink; never on photos or busy art." },
      confluence: { title: "Confluence", tags: ["atlassian", "confluence", "product", "logo"], note: "Full-color lockup for light backgrounds." },
      "confluence-inverse": { title: "Confluence (for dark backgrounds)", tags: ["atlassian", "confluence", "product", "logo", "dark background", "inverse"], note: "Wordmark in white, blue mark unchanged. Use on ink; never on photos or busy art." },
      "jira-service-management": { title: "Jira Service Management", tags: ["atlassian", "jsm", "service management", "itsm", "product", "logo"], note: "Full-color lockup for light backgrounds." },
      "jira-service-management-inverse": { title: "Jira Service Management (for dark backgrounds)", tags: ["atlassian", "jsm", "service management", "itsm", "product", "logo", "dark background", "inverse"], note: "Wordmark in white, yellow mark unchanged. Use on ink; never on photos or busy art." },
      "atlassian-mark": { title: "Atlassian mark", tags: ["atlassian", "atlassian", "product", "logo", "mark", "icon only"], note: "Mark alone, for small diagram nodes. Always set the product name beside or below it." },
      "confluence-mark": { title: "Confluence mark", tags: ["atlassian", "confluence", "product", "logo", "mark", "icon only"], note: "Mark alone, for small diagram nodes. Always set the product name beside or below it." },
      "jira-mark": { title: "Jira mark", tags: ["atlassian", "jira", "product", "logo", "mark", "icon only"], note: "Mark alone, for small diagram nodes. Always set the product name beside or below it." },
      "loom-mark": { title: "Loom mark", tags: ["atlassian", "loom", "product", "logo", "mark", "icon only"], note: "Mark alone, for small diagram nodes. Always set the product name beside or below it." },
    },
  },
  {
    id: "technology",
    label: "Technology logos",
    dir: "assets/technology",
    kind: "image",
    restricted: "Third-party marks. Check each company's brand guidelines before using them elsewhere.",
    description: "Marks of the AI and workplace tools that connect to Atlassian.",
    usage: "Architecture diagrams, with the product name beside or below the mark. For light backgrounds.",
    items: {
      "anthropic": { title: "Anthropic", tags: ["claude", "ai", "models", "logo", "mark"] },
      "claude": { title: "Claude", tags: ["anthropic", "ai", "assistant", "logo", "mark"] },
      "claude-code": { title: "Claude Code", tags: ["anthropic", "ai", "development", "coding", "logo", "mark"] },
      "gemini": { title: "Google Gemini", tags: ["google", "ai", "models", "logo", "mark"] },
      "github": { title: "GitHub", tags: ["git", "code", "repository", "logo", "mark"] },
      "gmail": { title: "Gmail", tags: ["google", "email", "workspace", "logo", "mark"] },
      "google-calendar": { title: "Google Calendar", tags: ["google", "calendar", "workspace", "logo", "mark"] },
      "google-docs": { title: "Google Docs", tags: ["google", "documents", "workspace", "logo", "mark"] },
      "google-drive": { title: "Google Drive", tags: ["google", "files", "workspace", "logo", "mark"] },
      "model-context-protocol": { title: "Model Context Protocol", tags: ["mcp", "ai", "connectors", "logo", "mark"] },
      "openai": { title: "OpenAI", tags: ["gpt", "chatgpt", "ai", "models", "logo", "mark"] },
      "slack": { title: "Slack", tags: ["chat", "messaging", "logo", "mark"] },
    },
  },
  {
    id: "partners",
    label: "Partner logos",
    dir: "assets/partners",
    kind: "image",
    restricted: "Third-party marks, shown on the Partners page. Check each partner's brand guidelines before using them elsewhere.",
    description: "Marketplace and technology partner logos.",
    usage: "Partner pages, co-sell decks, and proposals.",
    items: {
      adaptavist: { title: "Adaptavist", tags: ["partner", "marketplace", "scriptrunner"] },
      appfire: { title: "Appfire", tags: ["partner", "marketplace"] },
      atlassian: { title: "Atlassian", tags: ["partner", "atlassian", "vendor"] },
      elements: { title: "Elements", tags: ["partner", "marketplace"] },
      exalate: { title: "Exalate", tags: ["partner", "marketplace", "integration", "sync"] },
      jxl: { title: "JXL", tags: ["partner", "marketplace", "spreadsheets"] },
      osc: { title: "Open Source Consulting", tags: ["partner", "consulting"] },
      pledge1: { title: "Pledge 1%", tags: ["partner", "nonprofit", "giving"] },
      qmetry: { title: "QMetry", tags: ["partner", "marketplace", "testing", "qa"] },
      refined: { title: "Refined", tags: ["partner", "marketplace", "intranet", "confluence themes"] },
      revyz: { title: "Revyz", tags: ["partner", "marketplace", "backup"] },
      servicerocket: { title: "ServiceRocket", tags: ["partner", "marketplace"] },
      smartbear: { title: "SmartBear", tags: ["partner", "marketplace", "testing"] },
      squarespace: { title: "Squarespace", tags: ["partner", "website"] },
      tempo: { title: "Tempo", tags: ["partner", "marketplace", "time tracking", "timesheets"] },
    },
  },
  {
    id: "clients",
    label: "Client logos",
    dir: "assets/clients",
    kind: "image",
    restricted: "Client marks, approved for the website's \"Trusted by\" strip only. Get the client's permission before using them anywhere else.",
    description:
      "Client logos from Brandfetch, refreshed from the Jira Clients asset type. Each client has a logo for light backgrounds " +
      "(`<name>`) and, where the logo has transparency, a reverse version for dark backgrounds (`<name>-reverse`). " +
      "Reverse files are Brandfetch's light theme when it has one, otherwise a white silhouette derived from the logo. " +
      "Older .webp files are kept so existing links keep working.",
    usage: "Website only, unless the client has approved another use. Refresh with the refresh-client-logos skill.",
    items: {
      admis: { title: "ADMIS", tags: ["client", "finance", "light background"], note: "Brandfetch only has a 108px logo." },
      "admis-reverse": { title: "ADMIS (reverse)", tags: ["client", "finance", "dark background", "white"], note: "Derived white silhouette." },
      aires: { title: "Aires", tags: ["client", "relocation"], note: "No Website in Jira, so not refreshed from Brandfetch." },
      cllife: { title: "CL Life", tags: ["client", "insurance", "light background"], note: "Wide wordmark (~4.5:1). Cap at max-width 240px in a logo row." },
      "cllife-reverse": { title: "CL Life (reverse)", tags: ["client", "insurance", "dark background", "white"], note: "Derived white silhouette." },
      cowan: { title: "Cowan, DeBaets, Abrahams & Sheppard", tags: ["client", "legal", "law firm", "light background"], note: "A self-contained tile, so there is no reverse version." },
      maxim: { title: "Maxim Group", tags: ["client", "finance"], note: "No Website in Jira, so not refreshed from Brandfetch." },
      packer: { title: "The Packer Collegiate Institute", tags: ["client", "education", "school"], note: "Brandfetch has no logo for Packer (icon only), so this is the original file." },
      pagoda: { title: "Pagoda", tags: ["client"], note: "No Website in Jira, so not refreshed from Brandfetch." },
      towerhill: { title: "Tower Hill Insurance Group", tags: ["client", "insurance", "light background"] },
      "towerhill-reverse": { title: "Tower Hill Insurance Group (reverse)", tags: ["client", "insurance", "dark background", "white"], note: "Derived white silhouette." },
      vibrant: { title: "Vibrant", tags: ["client", "health", "nonprofit", "light background"], note: "Wide wordmark (~6:1). Cap at max-width 240px in a logo row." },
      "vibrant-reverse": { title: "Vibrant (reverse)", tags: ["client", "health", "nonprofit", "dark background", "white"], note: "Derived white silhouette." },
      wasteconnections: { title: "Waste Connections", tags: ["client", "waste", "utilities", "light background"] },
      "wasteconnections-reverse": { title: "Waste Connections (reverse)", tags: ["client", "waste", "utilities", "dark background"], note: "Brandfetch's light-theme logo." },
      zebra: { title: "The Zebra", tags: ["client", "insurance", "light background"] },
      "zebra-reverse": { title: "The Zebra (reverse)", tags: ["client", "insurance", "dark background", "white"], note: "Derived white silhouette." },
    },
  },
];

export const LIBRARY_EXTENSIONS = ["svg", "png", "jpg", "jpeg", "webp"];

// Public path of the gallery. Unlisted: not in the nav or sitemap, and
// served with noindex.
export const LIBRARY_PATH = "/library/";
