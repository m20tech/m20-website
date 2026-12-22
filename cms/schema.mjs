// CMS schema — the single source of truth for what's editable in PagesCMS.
//
// Each entry ties a template (an HTML file in the repo) to its content JSON
// and the fields editors see. `npm run cms:sync` turns this into .pages.yml;
// the build fails if templates, content, and this schema disagree.
//
// Adding, removing, or restructuring a section? Update the template, the
// content JSON, and the entry here together, then run `npm run cms:sync`.

import {
  string, text, markdown, image, object, list, strings,
  blocks, block, link, eyebrow, boolean, number, seo, artwork, icon,
} from "./fields.mjs";
import { artworkMedia } from "./artwork.mjs";

// The first folder is the default for image fields; the artwork folders are
// used by artwork() fields so each picker only shows that type.
export const media = [
  { name: "images", label: "Site images", input: "assets", output: "/assets" },
  ...artworkMedia,
];

// Site-wide settings: available to every template as site.* (used by the
// <head> partial for SEO defaults, favicon, and structured data).
export const settings = {
  name: "site",
  label: "SEO & site settings",
  template: null,
  path: "content/components/site.json",
  fields: [
    string("siteName", "Site name"),
    string("siteUrl", "Site URL", {
      description: "Production address, no trailing slash. Used for canonical links, the sitemap, and share images.",
      pattern: { regex: "^https://[^/]+$", message: "Use https://domain with no trailing slash." },
    }),
    image("defaultImage", "Default social share image", { description: "Used when a page has no share image. Best at 1200×630." }),
    image("favicon", "Favicon"),
    image("logo", "Logo for search engines"),
    strings("sameAs", "Social profiles", { description: "Full URLs of official profiles (LinkedIn etc.)." }),
  ],
};

const components = [
  {
    name: "header",
    label: "Site header",
    template: "Header.dc.html",
    path: "content/components/header.json",
    fields: [
      image("logo", "Logo"),
      string("logoAlt", "Logo alt text"),
      object("nav", "Navigation labels", [
        string("home", "Home"),
        string("ai", "AI"),
        string("rovo", "AI menu: Rovo"),
        string("claude", "AI menu: Claude on Atlassian"),
        string("services", "Services"),
        string("resources", "Resources menu"),
        string("caseStudies", "Case Studies"),
        string("valueProp", "AI Value Proposition"),
        string("learningLoop", "One Learning Loop"),
        string("partners", "Partners"),
      ]),
      string("cta", "Contact button"),
    ],
  },
  {
    name: "footer",
    label: "Site footer",
    template: "Footer.dc.html",
    path: "content/components/footer.json",
    fields: [
      image("logo", "Logo"),
      string("logoAlt", "Logo alt text"),
      object("badge", "Partner badge", [
        image("image", "Badge image"),
        string("alt", "Alt text"),
        string("href", "Link"),
      ]),
      list("links", "Footer links", [
        string("label", "Label"),
        string("href", "Link", { description: "A site path like /contact, a mailto: address, or a full https:// URL." }),
        boolean("newTab", "Open in new tab"),
      ]),
      string("copyright", "Copyright line", { description: "Shown after “© <current year>”." }),
    ],
  },
];

// Sections shared by the case study pages.
const caseStudyHero = () =>
  object("hero", "Hero", [
    string("eyebrow", "Eyebrow", { description: "Links back to the case studies index." }),
    string("title", "Heading"),
    text("intro", "Intro"),
    strings("tags", "Tags"),
    artwork("covers", "cover", "Cover image", { description: "Background art on the right of the hero (decorative). Pick the cover's .svg." }),
  ]);
const highlights = () =>
  object("highlights", "Project highlights", [
    eyebrow(),
    list("stats", "Stats", [string("value", "Value"), string("label", "Label")]),
  ]);
const overview = () =>
  object("overview", "Company overview", [
    eyebrow(),
    string("title", "Heading"),
    text("text", "Text"),
    string("industryLabel", "Industry label"),
    string("industry", "Industry"),
    string("focusLabel", "Focus label"),
    string("focus", "Focus"),
    string("challengeLabel", "Challenge label"),
    text("challenge", "Core challenge"),
  ]);
// Explanatory illustration with its alt text, placed in the solution section.
const illustration = () => [
  artwork("illustrations", "illustration", "Illustration"),
  string("illustrationAlt", "Illustration alt text", { required: false, description: "Describe what the illustration shows." }),
];
const section = (name, label, extra = []) =>
  object(name, label, [eyebrow(), string("title", "Heading"), text("text", "Text"), ...extra]);

// The four kinds of learning on /learning-loop; the template colors each one.
const LEARNING_KINDS = ["Feedback", "Status update", "SOP", "Contextual knowledge"];
const learningKind = (name, label) => ({
  name, label, type: "select", required: true, options: { values: LEARNING_KINDS },
});

// Claude on Atlassian (/claude): the hub and three solution pages share one
// template (cms/partials/claude-page.html) and this set of section blocks.
const opt = { required: false };
const claudeHead = () => [
  string("anchor", "Anchor", { description: "Used in links to this section, e.g. demos for #demos." }),
  { name: "ground", label: "Background", type: "select", required: true, options: { values: ["paper", "paper-alt", "ink"] } },
  string("eyebrow", "Eyebrow", { ...opt, description: "Optional small label above the heading. Use it only when it adds something the heading doesn't say." }),
  string("title", "Heading"),
  text("text", "Text", opt),
];
const claudeItems = (label = "Items") => list("items", label, [string("title", "Title"), text("text", "Text")]);
const claudeExample = () => object("example", "Example conversation", [
  string("label", "Label"),
  { name: "kind", label: "Kind", type: "select", required: true, options: { values: ["chat", "code"] } },
  text("ask", "What the person says"),
  text("reply", "Claude's reply"),
  string("sources", "Sources line", opt),
  text("note", "Note under the reply"),
], opt);
const claudeCrumbs = () => list("crumbs", "Breadcrumb", [
  string("label", "Label"),
  string("href", "Link", { ...opt, description: "Leave empty for the page you're on." }),
]);
const claudeFields = () => [
  seo(),
  claudeCrumbs(),
  object("hero", "Hero", [
    string("title", "Heading"),
    text("intro", "Intro"),
    link("button", "Main button"),
    link("second", "Second button"),
    string("note", "Small print", opt),
    artwork("covers", "cover", "Cover image", { description: "Background art on the right of the hero (decorative). Pick the cover's .svg." }),
  ]),
  blocks("sections", "Sections", [
    block("columns", "Columns", [...claudeHead(), claudeExample(), list("items", "Columns", [
      string("title", "Title"), text("text", "Text", opt), strings("points", "Checklist", opt),
    ])]),
    block("steps", "Steps", [...claudeHead(), string("stepLabel", "Word before the step number"), claudeExample(), claudeItems("Steps")]),
    block("links", "Linked rows", [...claudeHead(),
      boolean("split", "Heading beside the rows"),
      list("items", "Rows", [
        string("title", "Title"), text("text", "Text"), string("href", "Link"),
        artwork("spots", "spot", "Spot illustration"),
        string("meta", "Detail after the title", { ...opt, description: "For example a video's length." }),
        boolean("external", "Open in new tab"),
      ]),
      string("threadTitle", "Closing bar title", opt),
      string("threadText", "Closing bar text", opt),
    ]),
    block("facts", "Term and definition list", [...claudeHead(), claudeItems()]),
    block("map", "Illustrative data map", [...claudeHead(), claudeItems(),
      string("headName", "First column heading"), string("headPlace", "Second column heading"), string("headUse", "Third column heading"),
      list("rows", "Rows", [
        string("name", "Name"), image("logo", "Product logo"),
        number("bar", "Bar length (%)", { description: "The third column is a plain bar: real connections stay off public pages." }),
      ]),
      text("figureAlt", "Description for screen readers"),
      text("caption", "Caption"),
    ]),
    block("layers", "Layer diagram", [...claudeHead(),
      list("items", "Layers, top to bottom", [
        string("title", "Title"), boolean("main", "Highlight this layer"), boolean("wide", "Wide tiles"),
        list("parts", "Tiles", [
          string("name", "Name"), string("sub", "Small text", opt),
          image("logo", "Logo", { ...opt, description: "Official product mark (no wordmark). Shown with the name." }),
        ]),
      ]),
      string("up", "Upward arrow label"), string("down", "Downward arrow label"),
    ]),
    block("invite", "Walkthrough invitation", [
      string("anchor", "Anchor"), string("title", "Heading"), text("text", "Text"), link("button", "Button"),
    ]),
  ]),
  object("cta", "Closing call to action", [string("title", "Heading"), text("text", "Text"), link("button", "Button")]),
];

// The interactive walkthrough (/claude/walkthrough).
const STATUS = ["pass", "hold", "stop"];
const status = (name, label) => ({ name, label, type: "select", required: true, options: { values: STATUS } });
const stepId = () => string("id", "ID", { description: "Used in links, e.g. notice for /claude/walkthrough#notice. Don't change it once shared.", pattern: { regex: "^[a-z][a-z-]*$", message: "Use lowercase letters and hyphens." } });
const loopStep = (name, label, extra = []) => object(name, label, [
  stepId(), string("short", "Name in the step list"), string("title", "Heading"), text("text", "Text"), ...extra,
]);

const pages = [
  {
    name: "home",
    label: "Home",
    template: "index.html",
    path: "content/pages/home.json",
    fields: [
      seo(),
      object("hero", "Hero", [
        eyebrow(),
        image("image", "Background image", { description: "Decorative network art on the right of the hero." }),
        string("title", "Heading"),
        text("intro", "Intro"),
        link("primaryCta", "Primary button"),
        link("secondaryCta", "Secondary button"),
      ]),
      object("services", "What we do", [
        eyebrow(),
        string("title", "Heading"),
        text("intro", "Intro"),
        list("cards", "Service cards", [
          artwork("spots", "spot", "Spot", { description: "Shown at the top of the card (decorative). Pick the spot's .svg." }),
          string("title", "Title"),
          text("text", "Description"),
        ]),
      ]),
      object("howWeWork", "How we work", [
        eyebrow(),
        string("title", "Heading"),
        text("lead", "Lead paragraph"),
        text("body", "Body"),
        strings("points", "Checklist"),
      ]),
      object("rovo", "Rovo AI", [
        eyebrow(),
        string("title", "Heading"),
        text("intro", "Intro"),
        link("cta", "Button"),
        list("cards", "Cards", [string("label", "Label"), string("text", "Text")]),
      ]),
      object("clients", "Client logos", [
        string("heading", "Heading"),
        list("logos", "Logos", [
          image("image", "Logo", { options: { path: "assets/clients" } }),
          string("alt", "Company name (alt text)"),
          number("maxWidth", "Max width (px)", { description: "Optional — only for unusually wide logos." }),
        ]),
      ]),
      object("cta", "Closing call to action", [
        string("title", "Heading"),
        text("text", "Text"),
        link("button", "Button"),
      ]),
    ],
  },
  {
    name: "ai",
    label: "AI (Rovo)",
    template: "ai/index.html",
    path: "content/pages/ai.json",
    fields: [
      seo(),
      object("hero", "Hero", [eyebrow(), string("title", "Heading"), text("intro", "Intro"), link("cta", "Button"), link("second", "Second button")]),
      object("meet", "Meet Rovo", [
        eyebrow(),
        string("title", "Heading"),
        list("cards", "Cards", [
          artwork("spots", "spot", "Spot", { description: "Shown at the top of the card (decorative). Pick the spot's .svg." }),
          string("label", "Label"),
          string("title", "Title"),
          text("text", "Description"),
        ]),
        link("datasheet", "Datasheet button"),
      ]),
      object("agents", "Rovo agents", [
        eyebrow(),
        string("title", "Heading"),
        list("cards", "Agent cards", [
          artwork("spots", "spot", "Spot", { description: "Shown at the top of the card (decorative). Pick the spot's .svg." }),
          string("title", "Title"),
          text("text", "Description"),
        ]),
      ]),
      object("foundation", "Foundation", [eyebrow(), string("title", "Heading"), text("text", "Text")]),
      object("extend", "Extend", [
        eyebrow(),
        string("title", "Heading"),
        text("text", "Text"),
        image("image", "Image"),
        text("imageAlt", "Image alt text"),
      ]),
      object("cta", "Closing call to action", [text("title", "Heading"), link("button", "Button")]),
    ],
  },
  {
    name: "atlassian-services",
    label: "Services",
    template: "atlassian-services/index.html",
    path: "content/pages/atlassian-services.json",
    fields: [
      seo(),
      object("hero", "Hero", [eyebrow(), string("title", "Heading"), text("intro", "Intro")]),
      object("services", "What we do", [
        eyebrow(),
        string("title", "Heading"),
        list("cards", "Service cards", [
          artwork("spots", "spot", "Spot", { description: "Shown at the top of the card (decorative). Pick the spot's .svg." }),
          string("title", "Title"),
          text("text", "Description"),
        ]),
      ]),
      object("solutions", "Solutions", [
        eyebrow(),
        string("title", "Heading"),
        list("cards", "Solution cards", [
          artwork("spots", "spot", "Spot", { description: "Shown at the top of the card (decorative). Pick the spot's .svg." }),
          string("title", "Title"),
          text("text", "Description"),
        ]),
      ]),
      object("cycle", "Optimization cycle", [
        image("image", "Image"),
        string("imageAlt", "Image alt text"),
        eyebrow(),
        string("title", "Heading"),
        text("text", "Text"),
        link("cta", "Button"),
      ]),
      object("stack", "Atlassian stack", [
        string("title", "Heading"),
        list("products", "Products", [
          image("logo", "Logo", { required: false, description: "Official product logo for dark backgrounds (the -inverse file), shown at the top of the card." }),
          string("name", "Product", { description: "The logo's alt text. Shown as a label only when the card has no logo." }),
          string("title", "Tagline"),
          strings("items", "Checklist"),
        ]),
      ]),
      object("partner", "Partner banner", [eyebrow(), text("title", "Heading"), link("cta", "Button")]),
    ],
  },
  {
    name: "partners",
    label: "Partners",
    template: "partners/index.html",
    path: "content/pages/partners.json",
    fields: [
      seo(),
      object("hero", "Hero", [eyebrow(), string("title", "Heading"), text("intro", "Intro")]),
      list("partners", "Partners", [
        image("logo", "Logo", { options: { path: "assets/partners" } }),
        string("logoAlt", "Logo alt text"),
        string("name", "Name"),
        text("text", "Description"),
        string("url", "Website"),
        string("linkLabel", "Link text"),
      ]),
    ],
  },
  { name: "claude", label: "Claude on Atlassian", template: "claude/index.html", path: "content/pages/claude.json", fields: claudeFields() },
  { name: "claude-plugin", label: "Claude: org-wide plugin", template: "claude/plugin/index.html", path: "content/pages/claude-plugin.json", fields: claudeFields() },
  { name: "claude-learning-loop", label: "Claude: learning loop", template: "claude/learning-loop/index.html", path: "content/pages/claude-learning-loop.json", fields: claudeFields() },
  { name: "claude-code", label: "Claude: Claude Code integration", template: "claude/claude-code/index.html", path: "content/pages/claude-code.json", fields: claudeFields() },
  {
    name: "claude-walkthrough",
    label: "Claude: interactive walkthrough",
    template: "claude/walkthrough/index.html",
    path: "content/pages/claude-walkthrough.json",
    fields: [
      seo(),
      claudeCrumbs(),
      object("intro", "Intro", [string("title", "Heading")]),
      object("controls", "Buttons and labels", [
        string("partsLabel", "Part list label (screen readers)"),
        string("example", "Example label", { description: "Shown above every made-up example." }),
        string("step", "Step counter", { description: "{n} and {total} are filled in." }),
        string("back", "Back"), string("next", "Next"),
        string("nextPart", "Next, at the end of a part", { description: "{part} is the next part's title." }), string("restart", "Start again"),
        link("finish", "Button on the last step"),
      ]),
      object("governance", "Part 1: context and guardrails", [
        string("label", "Label"), string("title", "Title"), link("more", "Link to the solution page"),
        list("steps", "Steps", [
          stepId(), string("title", "Heading"), text("text", "Text"),
          text("aside", "Second paragraph", opt),
          text("ask", "What the person says"),
          text("start", "Reply before anything is picked", { ...opt, description: "Leave empty to show the first choice straight away." }),
          string("prompt", "Label for the choices"),
          list("choices", "Choices", [
            string("label", "Button"), text("reply", "Claude's reply"), string("sources", "Sources line", opt),
            list("records", "Records used", [string("name", "Record"), status("mark", "Mark"), string("status", "Status")], opt),
            status("mark", "Mark"), text("note", "What this shows"),
          ]),
        ]),
      ]),
      object("loop", "Part 2: learning loop", [
        string("label", "Label"), string("title", "Title"), link("more", "Link to the solution page"),
        string("ringLabel", "Diagram description for screen readers"),
        loopStep("notice", "Step: notice"),
        loopStep("capture", "Step: capture", [string("lessonLabel", "Lesson label"), string("originLabel", "Origin label")]),
        loopStep("check", "Step: check", [
          string("passLabel", "Passed label"), string("holdLabel", "Waiting label"), string("stopLabel", "Stopped label"),
          string("approve", "Approve button"), string("decline", "Decline button"),
          text("approved", "After approving"), text("declined", "After declining"),
        ]),
        loopStep("apply", "Step: apply", [
          text("pendingReply", "Reply while undecided"), text("declinedReply", "Reply after declining"), string("again", "Follow another button"),
        ]),
        list("lessons", "Lessons to follow", [
          string("source", "Source"), icon(), text("said", "What was said"), text("captured", "What was learned"),
          string("origin", "Where it came from"), status("outcome", "Outcome of the check"), text("check", "What the check found"),
          text("ask", "The next question"), text("reply", "Claude's next answer"),
        ]),
      ]),
      object("code", "Part 3: Claude Code, side by side", [
        string("label", "Label"), string("title", "Title"), link("more", "Link to the solution page"),
        stepId(), string("heading", "Heading"), text("text", "Text"),
        string("run", "Run button"), string("running", "Run button while running"), string("again", "Run button afterwards"),
        string("timeLabel", "Time label"), string("tokensLabel", "Tokens label"),
        text("summary", "Result for screen readers"),
        string("note", "Note about the figures", { description: "The figures are made up. Keep this note unless they're measured." }),
        list("options", "Options", [
          string("label", "Label"), string("title", "Title"), text("prompt", "What the developer types"),
          strings("log", "What Claude Code does", { description: "Up to six lines. They appear one by one." }),
          status("mark", "Mark"), text("result", "Result"),
          number("minutes", "Minutes taken"), number("tokens", "Tokens used (millions)"),
        ]),
      ]),
      object("cta", "Closing call to action", [string("title", "Heading"), text("text", "Text"), link("button", "Button")]),
    ],
  },
  {
    name: "case-studies",
    label: "Case Studies (index)",
    template: "case-studies/index.html",
    path: "content/pages/case-studies.json",
    fields: [
      seo(),
      eyebrow(),
      string("title", "Heading"),
      list("studies", "Case study cards", [
        string("href", "Link", { description: "Path of the case study page, e.g. /case-study-intranet." }),
        string("category", "Category"),
        string("title", "Title"),
        text("summary", "Summary"),
        string("linkLabel", "Link text"),
        artwork("spots", "spot", "Spot illustration", { description: "Shown at the top of the card (decorative). Pick the spot's .svg." }),
      ]),
    ],
  },
  {
    name: "privacy",
    label: "Privacy Policy",
    template: "privacy/index.html",
    path: "content/pages/privacy.json",
    fields: [
      seo(),
      object("hero", "Hero", [eyebrow(), string("title", "Heading"), string("updated", "Last updated line")]),
      blocks("body", "Policy text", [
        block("heading", "Heading", [string("text", "Heading")]),
        block("subheading", "Subheading", [string("text", "Subheading")]),
        block("paragraph", "Paragraph", [markdown("text", "Text")]),
        block("list", "Bullet list", [markdown("items", "Items", { list: true })]),
      ]),
    ],
  },
  {
    name: "not-found",
    label: "404 (page not found)",
    template: "404.html",
    path: "content/pages/404.json",
    fields: [
      seo(),
      eyebrow(),
      string("title", "Heading"),
      text("text", "Text"),
      link("cta", "Button"),
    ],
  },
  {
    name: "case-study-intranet",
    label: "Case Study: Intranet",
    template: "case-study-intranet/index.html",
    path: "content/pages/case-study-intranet.json",
    fields: [
      seo(),
      caseStudyHero(),
      highlights(),
      overview(),
      text("quote", "Client quote paragraphs", { list: true }),
      section("challenge", "The challenge", [
        string("listTitle", "Requirements heading"),
        strings("requirements", "Requirements"),
      ]),
      section("solution", "The solution", illustration()),
      section("design", "Design & features"),
      section("outcomes", "Outcomes", [link("cta", "Button")]),
    ],
  },
  {
    name: "case-study-dashboard",
    label: "Case Study: Dashboard",
    template: "case-study-dashboard/index.html",
    path: "content/pages/case-study-dashboard.json",
    fields: [
      seo(),
      caseStudyHero(),
      highlights(),
      overview(),
      object("challenge", "The challenge", [
        eyebrow(),
        string("title", "Heading"),
        text("intro", "Intro"),
        list("cards", "Challenge cards", [string("label", "Label"), string("title", "Title"), text("text", "Text")]),
        text("outro", "Closing paragraph"),
      ]),
      object("solution", "The solution", [
        eyebrow(),
        string("title", "Heading"),
        text("intro", "Intro"),
        ...illustration(),
        list("phases", "Phases", [
          string("label", "Label"),
          string("title", "Title"),
          list("specs", "Specs", [string("term", "Term"), string("value", "Value")]),
          string("result", "Result"),
        ]),
      ]),
      object("architecture", "Core architecture", [
        eyebrow(),
        list("parts", "Parts", [string("title", "Title"), markdown("text", "Text")]),
      ]),
      object("principles", "Key design principles", [eyebrow(), markdown("items", "Principles", { list: true })]),
      object("value", "Our value", [
        eyebrow(),
        string("title", "Heading"),
        text("intro", "Intro"),
        list("cards", "Cards", [
          artwork("spots", "spot", "Spot", { description: "Shown at the top of the card (decorative). Pick the spot's .svg." }),
          string("title", "Title"),
          text("text", "Text"),
        ]),
      ]),
      object("outcomes", "Outcomes", [
        eyebrow(),
        string("title", "Heading"),
        text("intro", "Intro"),
        strings("items", "Outcomes"),
        link("cta", "Button"),
      ]),
    ],
  },
  {
    name: "ai-value-proposition",
    label: "AI Value Proposition",
    template: "ai-value-proposition/index.html",
    path: "content/pages/ai-value-proposition.json",
    fields: [
      seo(),
      object("hero", "Hero", [eyebrow(), string("title", "Heading"), text("intro", "Intro"), strings("tags", "Tags")]),
      object("inside", "What's inside", [
        eyebrow(),
        list("cards", "Section cards", [
          string("href", "Link", { description: "Anchor of the section below, e.g. #forge-app." }),
          string("number", "Number"),
          string("title", "Title"),
          text("text", "Text"),
        ]),
      ]),
      object("forge", "01 · Forge app", [
        eyebrow(),
        string("title", "Heading"),
        strings("tags", "Tags"),
        string("backgroundLabel", "Background label"),
        text("background", "Background"),
        string("solutionLabel", "Solution label"),
        text("solution", "Solution"),
        list("features", "Feature cards", [
          artwork("spots", "spot", "Spot", { description: "Shown at the top of the card (decorative). Pick the spot's .svg." }),
          string("title", "Title"),
          strings("items", "Items"),
        ]),
        string("outcomesLabel", "Outcomes label"),
        strings("outcomes", "Outcomes"),
      ]),
      object("workflows", "02 · Agentic workflows", [
        eyebrow(),
        string("title", "Heading"),
        text("intro", "Intro"),
        strings("tags", "Tags"),
        list("cards", "Cards", [string("title", "Title"), text("text", "Text")]),
      ]),
      object("knowledge", "03 · Knowledge management", [
        eyebrow(),
        string("title", "Heading"),
        text("intro", "Intro"),
        strings("tags", "Tags"),
        object("featured", "Featured example", [
          string("label", "Label"),
          string("title", "Title"),
          text("intro", "Intro"),
          list("parts", "Sub-agents", [string("title", "Title"), text("text", "Text")]),
        ]),
        list("cards", "Cards", [string("title", "Title"), text("text", "Text")]),
      ]),
      object("governance", "04 · AI governance", [
        eyebrow(),
        string("title", "Heading"),
        text("intro", "Intro"),
        markdown("items", "Items", { list: true }),
      ]),
      object("cta", "Closing call to action", [text("title", "Heading"), link("button", "Button")]),
    ],
  },
  {
    name: "learning-loop",
    label: "One Learning Loop",
    template: "learning-loop/index.html",
    path: "content/pages/learning-loop.json",
    fields: [
      seo(),
      object("hero", "Hero", [
        eyebrow(),
        string("title", "Heading"),
        text("intro", "Intro"),
        link("watch", "Watch button", { description: "Usually #walkthrough, the video section." }),
        text("note", "Small print"),
      ]),
      object("video", "Walkthrough video", [
        eyebrow(),
        string("title", "Heading"),
        string("label", "Video description", { description: "Read out by screen readers." }),
        image("file", "Video file", { description: "An MP4 (H.264) under 25 MB, in assets/video/.", options: { extensions: ["mp4"] } }),
        image("poster", "Poster image", { description: "Shown before the video plays. A 1280×720 JPG." }),
        number("duration", "Length (seconds)", { description: "At normal speed. Places the chapter marks before the video loads." }),
        string("playLabel", "Play button"),
        string("loadingLabel", "Loading text", { description: "{progress} becomes the percent loaded." }),
        object("controls", "Player button names", [
          string("play", "Play"),
          string("pause", "Pause"),
          string("mute", "Mute"),
          string("unmute", "Sound on"),
          string("seek", "Seek bar"),
          string("fullscreen", "Full screen"),
        ], { description: "Read out by screen readers and shown as tooltips." }),
        string("speedLabel", "Speed label"),
        number("defaultSpeed", "Starting speed", { description: "Must match one of the speeds below, e.g. 0.75." }),
        list("speeds", "Speeds", [number("rate", "Rate", { description: "1 is normal speed." }), string("label", "Button text")]),
        string("chaptersLabel", "Chapters label"),
        list("chapters", "Chapters", [
          number("start", "Start (seconds)"),
          string("time", "Start as shown, e.g. 1:05"),
          string("label", "Label", { description: "e.g. Overview, or Example 1 of 3." }),
          string("title", "Title", { description: "What the viewer will see, in a few words." }),
          text("text", "One-line description"),
        ]),
      ]),
      object("diagram", "Loop diagram", [
        string("label", "Screen-reader description"),
        ...["top", "right", "bottom", "left"].map((pos) =>
          object(pos, `Node: ${pos}`, [icon(), string("title", "Title"), string("sub", "Subtitle")])),
      ]),
      object("overview", "Four stops", [
        eyebrow(),
        string("title", "Heading"),
        text("intro", "Intro"),
        list("stages", "Stage cards", [
          string("href", "Link", { description: "Anchor of the section below, e.g. #learning-queue." }),
          string("number", "Number"),
          icon(),
          string("title", "Title"),
          text("text", "Text"),
        ]),
      ]),
      object("platform", "01 · Agent platform", [
        eyebrow(),
        string("title", "Heading"),
        text("text", "Text"),
        list("layers", "Layers", [
          string("number", "Layer number"),
          string("name", "Name"),
          boolean("dark", "Highlight (dark)", { description: "Shows this layer on ink, like the context layer." }),
          text("note", "Note", { required: false }),
          strings("items", "Items"),
        ]),
        text("flow", "Flow note", { description: "Under the layers: how context and actions move between them." }),
      ]),
      object("queue", "02 · Learning queue", [
        eyebrow(),
        string("title", "Heading"),
        text("text", "Text"),
        image("tableLogo", "Table logo"),
        string("tableLogoAlt", "Table logo alt text"),
        string("tableTitle", "Table title"),
        string("tableLabel", "Table label"),
        string("keyLabel", "Key column"),
        string("summaryLabel", "Summary column"),
        string("kindLabel", "Kind column"),
        string("fromLabel", "From column"),
        list("rows", "Rows", [
          string("key", "Key"),
          string("summary", "Summary"),
          learningKind("kind", "Kind"),
          string("from", "From"),
        ]),
        list("kinds", "Kinds of learning", [learningKind("name", "Kind"), text("text", "Text")]),
      ]),
      object("gate", "03 · Sort and gate", [
        eyebrow(),
        string("title", "Heading"),
        text("text", "Text"),
        list("gates", "Gates", [string("name", "Name"), text("text", "Text")]),
        string("outcomesTitle", "Outcomes label"),
        list("outcomes", "Outcomes", [
          string("learning", "Learning"),
          string("result", "Result"),
          {
            name: "kind", label: "Outcome", type: "select", required: true,
            description: "pass: routed. hold: waits for a person. stop: never kept.",
            options: { values: ["pass", "hold", "stop"] },
          },
        ]),
      ]),
      object("destinations", "04 · Destinations", [
        eyebrow(),
        string("title", "Heading"),
        text("text", "Text"),
        list("groups", "Groups", [
          string("label", "Label"),
          boolean("personal", "Personal (dashed outline)"),
          list("items", "Destinations", [
            image("logo", "Logo", { required: false, description: "Official logo only. Leave empty when there isn't one." }),
            string("logoAlt", "Logo alt text", { required: false }),
            string("title", "Title"),
            text("text", "Text"),
            {
              name: "kinds", label: "Kinds it accepts", type: "select", list: true, required: true,
              options: { values: LEARNING_KINDS },
            },
          ]),
        ]),
        text("closing", "Closing line"),
      ]),
      object("examples", "Worked examples", [
        eyebrow(),
        string("title", "Heading"),
        text("intro", "Intro"),
        list("items", "Examples", [
          string("label", "Label"),
          string("title", "Title"),
          text("intro", "Intro"),
          strings("landed", "Where it landed"),
          object("outcome", "Why it matters", [
            string("title", "Title", { required: false }),
            text("text", "Text", { required: false }),
          ], { description: "Optional. Leave both empty to hide it." }),
          list("steps", "Steps", [string("title", "Title"), text("text", "Text")]),
        ]),
      ]),
      object("plugin", "Under the loop: the plugin", [
        eyebrow(),
        string("title", "Heading"),
        text("text", "Text"),
        string("deployLabel", "Deployment label"),
        list("deploy", "Deployment", [icon(), string("title", "Title"), text("text", "Text")]),
        string("modelLabel", "Data model label"),
        text("modelText", "Data model text"),
        string("modelTag", "Data model tag", { description: "e.g. Illustrative example." }),
        string("entityLabel", "Entity column"),
        string("whereLabel", "Where column"),
        string("roleLabel", "Role column"),
        list("entities", "Entities", [string("entity", "Entity"), string("where", "Where"), text("role", "Role")]),
        list("modelPoints", "Data model points", [string("title", "Title"), text("text", "Text")]),
        string("rulesLabel", "Guardrails label"),
        text("rulesText", "Guardrails text"),
        list("rules", "Guardrails", [string("title", "Title"), string("short", "In short"), text("text", "Text")]),
        text("rulesNote", "Guardrails note"),
      ]),
      object("code", "Under the loop: Claude Code", [
        eyebrow(),
        string("title", "Heading"),
        text("text", "Text"),
        string("stepLabel", "Step label", { description: "Shown before each step number." }),
        list("steps", "Steps", [string("title", "Title"), text("text", "Text")]),
        list("benefits", "Benefits", [icon(), string("title", "Title"), text("text", "Text")]),
      ]),
      object("cta", "Closing call to action", [text("title", "Heading"), text("text", "Text"), link("button", "Button")]),
    ],
  },
  {
    name: "contact",
    label: "Contact",
    template: "contact/index.html",
    path: "content/pages/contact.json",
    fields: [
      seo(),
      object("intro", "Intro", [
        eyebrow(),
        string("title", "Heading"),
        text("text", "Text"),
        link("emailLink", "Email link", { description: "Use a mailto: link, e.g. mailto:sales@m20tech.com." }),
      ]),
      object("form", "Form", [
        string("firstNameLabel", "First name label"),
        string("lastNameLabel", "Last name label"),
        string("emailLabel", "Email label"),
        string("subjectLabel", "Subject label"),
        string("messageLabel", "Message label"),
        string("submitLabel", "Submit button"),
        string("sendingLabel", "Submit button while sending"),
        text("invalidText", "Validation message"),
        text("errorText", "Send-failure message"),
      ]),
      object("thanks", "Thank-you popup", [
        string("title", "Heading"),
        text("text", "Text"),
        string("closeLabel", "Close button"),
      ]),
    ],
  },
];

// Sidebar groups in the PagesCMS UI.
export const groups = [
  { name: "pages", label: "Pages", entries: pages },
  { name: "site", label: "Site-wide", entries: [settings, ...components] },
];

export { pages };
export const entries = [...pages, settings, ...components];
