(function () {
  const FALLBACK_DATA = {
    pillars: [
      {
        id: "skills-tools",
        number: "01",
        title: "PM Skills × AI Tools",
        description:
          "How core product workflows—discovery, prototyping, PRDs, and analytics—transform with AI copilots and agents.",
        badge: "Core Craft"
      },
      {
        id: "best-practices",
        number: "02",
        title: "Best Practices & Playbooks",
        description:
          "Actionable guides on AI evals, non-deterministic UX, prompt engineering for PMs, and shipping with confidence.",
        badge: "Frameworks"
      },
      {
        id: "case-studies",
        number: "03",
        title: "AI Product Case Studies",
        description:
          "Teardowns and architectural deep dives into how leading product teams design, measure, and scale AI features.",
        badge: "Teardowns"
      },
      {
        id: "interviews",
        number: "04",
        title: "Guest Interviews",
        description:
          "Candid video and written conversations with AI PMs, founders, and researchers building the next wave of products.",
        badge: "Conversations"
      }
    ],
    posts: [
      {
        id: "hollow-spec-crisis-ai-prds",
        title: "The Hollow Spec Crisis: Why AI-Generated PRDs Are Hurting PM Credibility",
        excerpt:
          "Generating a strategy doc or PRD now takes ten minutes instead of two days, but document quality has dropped sharply. Here is what is happening inside product teams right now, why readers are tuning out AI-generated specs, and how to use AI to sharpen your thinking without losing your voice or credibility.",
        pillar: "skills-tools",
        pillarLabel: "PM Skills × AI Tools",
        format: "article",
        formatLabel: "Essay + Playbook",
        date: "Nov 2026",
        readTime: "6 min read",
        featured: true,
        crossPosted: ["LinkedIn", "Substack"],
        tags: ["PRD", "Product Strategy", "Specification", "Workflow"],
        body: [
          "### The Bad Trade-Off: Optimizing for Typing Speed Over Thinking Quality",
          "Over the last year, generating a Product Requirements Document (PRD) or strategy memo has become incredibly fast. A Product Manager can feed a few rough notes into an LLM and produce a formatted, five-page specification in under ten minutes.",
          "On the surface, this looks like a massive productivity win. In practice, it has created a severe quality problem.",
          "Writing a PRD was never supposed to be a typing test. The value of writing a specification comes from the friction of thinking through hard trade-offs, edge cases, and system constraints. When you bypass that struggle by letting a model generate the document from a thin prompt, you trade quality for speed. In product management, where one blurry requirement can waste two sprints of engineering time, trading specification quality for drafting speed is a terrible bargain.",
          "Across product teams today, four specific failure modes are playing out on the ground.",
          "### 1. The Allergic Reaction to Hollow Verbosity",
          "Engineers, designers, and executives have developed an immediate allergic reaction to verbose, AI-generated documents.",
          "When a human PM writes a direct requirement, it usually takes two sentences. When an LLM expands a bullet point, it produces three paragraphs of polite, well-structured filler before stating the actual point. The document looks thorough from a distance, but when you read it closely, it feels hollow. Instead of stating clear decisions, it hides behind broad generalizations like \"ensuring a seamless user experience\" or \"optimizing cross-functional workflows.\"",
          "When team members open a six-page spec and realize the first page contains zero concrete decisions, they stop reading.",
          "### 2. Linguistic Tells That Instantly Tank Credibility",
          "Readers have become remarkably good at spotting the default stylistic habits of large language models within the first ten seconds of scanning a page:",
          "• Overuse of hyphens and dashes: Models constantly stitch clauses together with dashes to simulate conversational rhythm.",
          "• Unnecessary suspense building: Phrases like \"Here is the reality,\" \"But there is a catch,\" or \"This changes everything\" add theatrical fluff that belongs in a marketing thread, not an engineering spec.",
          "• Contrived contrast formulas: Sentences structured as \"This is not just about X; it is about Y\" appear in almost every unedited AI draft.",
          "• Superficial closing punchlines: Models love to wrap up every section with a neat, motivational one-liner that adds zero operational value.",
          "When colleagues spot these patterns in your PRD or strategy memo, your credibility takes an immediate hit. The issue is not that you used an AI tool. The issue is what those patterns signal: that the author outsourced the thinking and did not care enough to edit the argument into direct language.",
          "### 3. Sloppy Authorship and Unchecked Hallucinations",
          "Because LLM output looks clean, structured, and grammatically polished, many writers have stopped checking their documents word by word.",
          "This habit is dangerous. Left unchecked, models routinely hallucinate subtle details inside product specs. They invent API capabilities that do not exist in your stack, assume permissions models you have not built, or state directional metrics that were never verified.",
          "Nothing destroys a PM's trust faster than sitting in a live spec review, getting challenged by a Staff Engineer on a specific paragraph in the PRD, and realizing in real time that you did not actually read or verify that sentence before sharing the doc.",
          "### 4. Ambiguity Disguised as Completeness",
          "A one-shot AI spec fills in every section of a template, which creates a false sense of completion. It will happily generate twelve user stories and a risk mitigation table while completely dodging the two hardest questions the team actually needs answered: What are we explicitly choosing NOT to build in v1? And what happens when the happy path fails midway through a transaction?",
          "### How to Invert the Workflow: Human Writes, AI Interrogates",
          "You do not need to abandon AI tools to fix this. You simply need to flip the role the model plays in your workflow. Never use AI as a ghostwriter to turn five bullets into five pages. Use AI as a ruthless critic to turn messy notes into one dense, verified page.",
          "1. Draft the Core Spine Yourself: Before opening an AI tool, write the raw core of the document in your own blunt words. Cover five essentials: Problem Evidence (customer pain and funnel data), The Core Bet, Hard Non-Goals for v1, System Constraints (API limits, latency, permissions), and Success/Kill Metrics.",
          "2. Use AI to Interrogate, Not Expand: Once your raw draft is on paper, feed it to your AI tool and forbid it from rewriting your prose. Ask it to act as a skeptical Staff Engineer and Lead Designer, listing the top 7 logical gaps, unstated assumptions, missing error states, or vague requirements that would block implementation.",
          "3. Strip Out the AI Style Artifacts: If you use an LLM to help organize tables or tighten sections, enforce a strict style filter. Ban hyphens and dashes as sentence connectors. Ban rhetorical warm-ups, suspense builders, and closing summary punchlines. Replace vague adjectives (\"fast,\" \"intuitive,\" \"graceful\") with explicit numbers or state tables.",
          "4. The Word-by-Word Verification Pass: Treat your name at the top of a PRD or strategy doc as a personal signature. Before sharing a link with your team, read every single line word by word. Verify every number, every technical assumption, and every edge case. If a sentence does not add new information or state a clear decision, delete it.",
          "A one-page document where every sentence is true, direct, and battle-tested will align a team ten times faster than a five-page document that nobody trusts."
        ]
      },
      {
        id: "evals-are-the-new-prd",
        title: "Why Evals Are the New PRD: Specifying Non-Deterministic Products",
        excerpt:
          "Traditional PRDs assume deterministic if-then logic. When building with LLMs, your evaluation dataset is your true product specification. Here is a practical framework for writing Eval-Driven PRDs.",
        pillar: "best-practices",
        pillarLabel: "Best Practices",
        format: "article",
        formatLabel: "Essay + Framework",
        date: "Nov 2026",
        readTime: "7 min read",
        featured: false,
        crossPosted: ["LinkedIn", "Substack"],
        tags: ["Evals", "PRD", "Product Strategy"],
        body: [
          "For the last fifteen years, Product Managers wrote specifications around deterministic states: Given state A, when the user clicks B, the system returns C. With foundation models and agentic workflows, that contract breaks.",
          "### The Shift from Rules to Distributions",
          "An AI feature doesn't pass or fail a single binary test—it performs across a probability distribution of user intents, edge cases, and latency constraints. If you only write prose user stories, engineering and product end up debating anecdotal prompt outputs instead of shipping systematically.",
          "### The 4-Part AI Product Spec",
          "1. **Golden Dataset (25–50 real scenarios):** Before writing code, curate examples of ideal inputs, messy real-world inputs, and adversarial inputs alongside the expected rubric.",
          "2. **Scoring Rubric (Code + LLM-as-Judge):** Define hard constraints (JSON schema validity, latency < 1.5s, zero PII leakage) and qualitative dimensions (tone, groundedness, actionability).",
          "3. **Fallback & UX Guardrails:** What happens when confidence is low? Design graceful degradation before launch.",
          "4. **Unit Economics Ceiling:** Token cost per successful task completion—not per API call."
        ]
      },
      {
        id: "prompting-vs-rag-vs-finetuning-playbook",
        title: "Prompting vs. RAG vs. Fine-Tuning: A Product Manager's Architecture Playbook",
        excerpt:
          "How to avoid the #1 costly mistake in AI product development: fine-tuning a model when you actually needed Retrieval-Augmented Generation (or a better prompt + eval loop).",
        pillar: "best-practices",
        pillarLabel: "Best Practices",
        format: "article",
        formatLabel: "Interactive Guide + Playbook",
        date: "Nov 2026",
        readTime: "8 min read",
        featured: false,
        crossPosted: ["LinkedIn", "Substack", "GitHub"],
        tags: ["RAG", "Fine-Tuning", "Architecture", "Unit Economics"],
        body: [
          "One of the highest-leverage decisions an AI Product Manager makes with engineering is choosing the right adaptation pattern: In-Context Prompting, Retrieval-Augmented Generation (RAG), or Fine-Tuning.",
          "### The Golden Rule: RAG is for Facts, Fine-Tuning is for Form",
          "• Use Prompt Engineering + Context Caching first to establish your baseline quality and build your evaluation dataset.",
          "• Use RAG when your product relies on dynamic, proprietary, or permission-scoped facts that change frequently and require verifiable source citations.",
          "• Use Fine-Tuning (or distillation into a smaller model) when you need to teach a model a specialized output format, consistent brand voice, domain-specific syntax, or when you need to slash latency (<500ms) and per-token inference cost at scale.",
          "### Try the Interactive Decision Matrix",
          "Scroll down to the Interactive AI PM Workbench on the home page to score your specific product constraints across 6 dimensions and export a ready-to-paste Markdown Architecture Brief for your PRD."
        ]
      },
      {
        id: "from-wireframes-to-working-prototypes",
        title: "From Static PRDs to Live Code: The AI-Native PM Prototyping Stack",
        excerpt:
          "How product managers are using coding agents, Cursor/Antigravity, and synthetic data to validate product ideas with working software in 45 minutes instead of waiting two sprints.",
        pillar: "skills-tools",
        pillarLabel: "PM Skills × AI Tools",
        format: "video",
        formatLabel: "Video + Walkthrough",
        date: "Nov 2026",
        readTime: "14 min watch",
        featured: false,
        youtubeId: "M7lc1UVf-VE",
        crossPosted: ["YouTube", "LinkedIn"],
        tags: ["Prototyping", "AI Coding", "Workflow"],
        body: [
          "The bottleneck in product discovery used to be translating a 6-page document into something a customer could actually react to. Today, an AI-fluent PM can go from raw customer call transcripts to an interactive coded prototype in a single afternoon.",
          "### What We Cover in This Video Walkthrough",
          "- **Step 1: Synthesizing Unstructured Discovery:** Extracting friction points across 20 user interviews without losing nuance.",
          "- **Step 2: Rapid Interactive Prototyping:** Pairing with an AI coding agent to build a realistic front-end flow with real state.",
          "- **Step 3: Live Customer Testing:** Why users give 10x more honest feedback when clicking a working prototype vs. viewing static slides."
        ]
      },
      {
        id: "case-study-copilot-ux-patterns",
        title: "Case Study: Why Inline Diffs Beat Chat Sidebars in B2B Workflows",
        excerpt:
          "A visual teardown of 12 enterprise AI products showing why the 'slap a chatbot on the right side' era is ending—and the ambient UX patterns replacing it.",
        pillar: "case-studies",
        pillarLabel: "Case Studies",
        format: "visual",
        formatLabel: "Visual Teardown",
        date: "Oct 2026",
        readTime: "6 min read",
        featured: false,
        crossPosted: ["YouTube", "X", "LinkedIn"],
        tags: ["UX Patterns", "B2B AI", "Case Study"],
        body: [
          "When generative AI first entered SaaS products, nearly every team shipped the exact same interface: a collapsible right-hand chat drawer that forced users to become prompt engineers.",
          "### Key Findings from Our 12-Product Teardown",
          "- **Blank-Canvas Paralysis:** 68% of enterprise users abandon open-ended chat boxes after their second session because typing context takes longer than doing the task manually.",
          "- **The Winner—Ambient Next-Action Previews:** High-retention AI products pre-compute the likely action in the background and present a one-click `Tab-to-Accept` or inline diff directly inside the user's canvas.",
          "- **Trust Through Provenance:** Showing *why* the model suggested an action (linking to the source ticket, doc, or metric) increased acceptance rates by 2.4x."
        ]
      },
      {
        id: "interview-hiring-ai-pms",
        title: "Guest Interview: What Hiring Managers Actually Look for in AI Product Managers",
        excerpt:
          "We sat down with VP of Product leaders to unpack the difference between 'AI theater' on a resume and genuine AI product sense—plus how aspiring PMs can build proof-of-work.",
        pillar: "interviews",
        pillarLabel: "Guest Interviews",
        format: "video",
        formatLabel: "Guest Interview (Video + Transcript)",
        date: "Oct 2026",
        readTime: "22 min watch",
        featured: false,
        youtubeId: "M7lc1UVf-VE",
        crossPosted: ["YouTube", "Spotify", "LinkedIn"],
        tags: ["Career", "Interviews", "Hiring"],
        body: [
          "In our inaugural guest interview, we explore the #1 question aspiring and transitioning Product Managers ask: *How do I prove I can build AI products if my current company moves slowly?*",
          "### Highlights from the Conversation",
          "**Q: What separates a top 5% AI PM candidate right now?**",
          "\"They don't just talk about models; they show me something they built or evaluated over a weekend. When a candidate shares a GitHub repo or a live tool they shipped—and can explain where the model failed and how they fixed the prompt or UX—that immediately puts them at the top of the stack.\"",
          "**Q: Do PMs need to be machine learning engineers?**",
          "\"No. You don't need to write custom CUDA kernels. You *do* need intuition for context windows, retrieval vs. fine-tuning trade-offs, latency budgets, and how to design an evaluation harness.\""
        ]
      }
    ],
    toolMatrix: [
      {
        stage: "01. Discovery & Synthesis",
        traditional: "Manual tagging in spreadsheets, static affinity maps",
        aiAugmented: "Automated theme clustering across transcripts + citation-backed insight search",
        pmSkillShift: "From summarizing notes → Asking sharper investigative questions & validating edge cases"
      },
      {
        stage: "02. Spec & Prototyping",
        traditional: "10-page narrative PRD + waiting weeks for design mocks",
        aiAugmented: "Working coded prototypes + Eval dataset + concise architectural constraints",
        pmSkillShift: "From describing screens → Designing interactive flows & failure-mode guardrails"
      },
      {
        stage: "03. Quality & Shipping",
        traditional: "Binary QA sign-off before launch",
        aiAugmented: "Automated LLM-as-judge evals, shadow deployments, & cost/latency telemetry",
        pmSkillShift: "From one-time UAT → Continuous quality calibration & unit-economics management"
      },
      {
        stage: "04. Growth & Iteration",
        traditional: "Funnel analytics only (clicks & pageviews)",
        aiAugmented: "Semantic conversation analytics, thumbs-up/down root-cause clustering, implicit acceptance rate",
        pmSkillShift: "From funnel optimization → Closing the data flywheel loop"
      }
    ]
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderInlineMarkdown(text) {
    let safe = escapeHtml(text);
    safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return safe;
  }

  function renderPostBody(blocks) {
    const html = [];
    let listType = null;

    const closeList = () => {
      if (listType) {
        html.push(listType === "ul" ? "</ul>" : "</ol>");
        listType = null;
      }
    };

    (blocks || []).forEach((rawBlock) => {
      const block = String(rawBlock).trim();
      if (!block) return;

      if (block.startsWith("### ")) {
        closeList();
        html.push(`<h2>${renderInlineMarkdown(block.slice(4))}</h2>`);
        return;
      }

      if (block.startsWith("## ")) {
        closeList();
        html.push(`<h2>${renderInlineMarkdown(block.slice(3))}</h2>`);
        return;
      }

      const ulMatch = block.match(/^(?:•|-)\s+(.*)$/);
      if (ulMatch) {
        if (listType !== "ul") {
          closeList();
          html.push("<ul>");
          listType = "ul";
        }
        html.push(`<li>${renderInlineMarkdown(ulMatch[1])}</li>`);
        return;
      }

      const olMatch = block.match(/^\d+\.\s+(.*)$/);
      if (olMatch) {
        if (listType !== "ol") {
          closeList();
          html.push("<ol>");
          listType = "ol";
        }
        html.push(`<li>${renderInlineMarkdown(olMatch[1])}</li>`);
        return;
      }

      closeList();
      html.push(`<p>${renderInlineMarkdown(block)}</p>`);
    });

    closeList();
    return html.join("\n");
  }

  function getFormatIcon(format) {
    if (format === "video") return "▶";
    if (format === "visual") return "◈";
    return "✦";
  }

  function getPostUrl(postId) {
    return `./post.html?id=${encodeURIComponent(postId)}`;
  }

  async function loadSiteData() {
    try {
      const res = await fetch("./data/content.json", { cache: "no-cache" });
      if (res.ok) {
        return await res.json();
      }
    } catch (_) {
      // Fallback data is used for file:// protocol or offline compatibility
    }
    return FALLBACK_DATA;
  }

  function initThemeToggle() {
    const savedTheme = localStorage.getItem("pm_ai_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);

    const themeBtn = document.getElementById("theme-toggle");
    if (!themeBtn) return;

    themeBtn.textContent = savedTheme === "dark" ? "☀" : "☾";
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("pm_ai_theme", next);
      themeBtn.textContent = next === "dark" ? "☀" : "☾";
    });
  }

  window.PM_AI_SHARED = {
    FALLBACK_DATA,
    escapeHtml,
    renderInlineMarkdown,
    renderPostBody,
    getFormatIcon,
    getPostUrl,
    loadSiteData,
    initThemeToggle
  };
})();
