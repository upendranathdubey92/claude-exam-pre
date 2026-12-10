// Source of truth: Claude Certified Developer - Foundations Exam Guide v1.0, effective July 2026.

export const EXAM = {
  code: "CCDV-F",
  name: "Claude Certified Developer – Foundations",
  items: 53,
  minutes: 120,
  scaleLow: 100,
  scaleHigh: 1000,
  cut: 720,
  fee: "$125 USD",
  validity: "12 months",
  delivery: "Pearson VUE — online proctored or test centre",
  format: "Multiple-choice and multiple-response; each item states how many to select",
  retakes: "14 days after the first fail, 30 after the second, 90 after the third. Four attempts per rolling year.",
  renewal: "Free non-proctored renewal assessment at 12 months. Let it lapse and you retake the full exam at full price.",
  guideVersion: "v1.0, effective July 2026",
};

export type Skill = { name: string; weight: number; blurb: string };
export type Trap = { claim: string; verdict: "false" | "true" | "careful"; truth: string };
export type Drill = { q: string; a: string };

export type Domain = {
  slug: string;
  num: number;
  name: string;
  short: string;
  weight: number;
  items: number;
  hours: number;
  startRank: number;
  startWhy: string;
  oneLiner: string;
  skills: Skill[];
  mustKnow: string[];
  traps: Trap[];
  drills: Drill[];
  build: string[];
};

export const DOMAINS: Domain[] = [
  {
    slug: "agents-and-workflows",
    num: 1,
    name: "Agents and Workflows",
    short: "Agents",
    weight: 14.7,
    items: 8,
    hours: 4,
    startRank: 4,
    startWhy:
      "Heavy for its size and highly patternable — but it leans on context engineering, so take it after domain 6.",
    oneLiner:
      "Who owns the control flow: your code, or the model? Everything else in this domain is a corollary.",
    skills: [
      {
        name: "Agent Architecture",
        weight: 4.5,
        blurb:
          "Workflow-versus-agent decision criteria, manager/supervisor hierarchies, and the role of subagents in task execution.",
      },
      {
        name: "Agent Construction with Claude",
        weight: 5.3,
        blurb:
          "Claude Agent SDK, custom agent loops and harnesses, self-hosted versus Anthropic-hosted deployment, and hooks for deterministic actions.",
      },
      {
        name: "Agent Patterns and Frameworks",
        weight: 4.9,
        blurb:
          "Tool-use loops, subagents, memory, context-window management, and agentic abstraction frameworks (Strands, LangGraph, PydanticAI).",
      },
    ],
    mustKnow: [
      "Workflow = your code determines the sequence of model and tool calls in advance. Agent = the model picks the next step at runtime and the turn count is unknown until it stops requesting tools.",
      "A classifier that outputs a label feeding a Python if-statement is still a WORKFLOW. The model chose a label; your code chose the path.",
      "The five workflow patterns: prompt chaining, routing, parallelization (sectioning or voting), orchestrator-workers, evaluator-optimizer.",
      "Autonomy ladder: single call → fixed workflow → orchestrator-workers → autonomous agent. Start on the lowest rung that meets the requirement.",
      "Each subagent runs in its own conversation with isolated context. Only its final message returns to the parent — intermediate tool calls and raw results never reach the lead.",
      "Three reasons subagents win: context pollution, parallel breadth, and tool specialisation. Not speed.",
      "Multi-agent systems burn 3–10× more tokens than a single agent for an equivalent task.",
      "Poor fit for subagents: tasks where all agents need identical context, heavy interdependencies, and most coding work.",
      "Agent SDK subagents are restricted by their tools field — tools: [\"Read\", \"Grep\", \"Glob\"] is a read-only subagent.",
      "Four questions before building an agent at all: is the task genuinely hard to specify, does the outcome justify the cost, is Claude capable here, and can errors be caught and rolled back?",
    ],
    traps: [
      {
        claim: "Orchestrator-workers and parallelization are the same shape.",
        verdict: "false",
        truth:
          "Orchestrator-workers has the model decide the subtasks at runtime. Parallelization runs subtasks you fixed in code.",
      },
      {
        claim: "Subagents make the system faster.",
        verdict: "false",
        truth:
          "Parallelism improves thoroughness. Total computation rises, so wall-clock time often increases.",
      },
      {
        claim: "The orchestrator can see everything its subagents did.",
        verdict: "false",
        truth: "Only final messages return. Intermediate tool calls stay isolated inside the subagent.",
      },
      {
        claim: "An agent will outperform a workflow if you can afford it.",
        verdict: "false",
        truth:
          "For a well-defined task, replacing a working pipeline with an agent trades away predictability for latency and cost the task does not need.",
      },
    ],
    drills: [
      {
        q: "Three independent prompts scan the same diff for different vulnerability classes and the results are aggregated. Which pattern?",
        a: "Parallelization — sectioning. The subtasks are fixed in code.",
      },
      {
        q: "Draft the copy, then run a compliance check, then translate. Which pattern?",
        a: "Prompt chaining. Three fixed sequential steps, each consuming the previous output.",
      },
      {
        q: "A lead model reads an open research question and decides how many investigators to spawn and what each should look into. Which pattern?",
        a: "Orchestrator-workers. The split is chosen at runtime, not in code.",
      },
      {
        q: "An existing draft → check → write pipeline already meets its quality bar. Should it become an agent?",
        a: "No. It would give up predictability for latency and cost the requirement does not call for.",
      },
    ],
    build: [
      "Write the same task twice: once as a routing workflow, once as a tool-use agent loop. Compare turns, tokens and variance.",
      "Add one subagent with a restricted tool list and log exactly what crosses back to the parent.",
    ],
  },

  {
    slug: "applications-and-integration",
    num: 2,
    name: "Applications and Integration",
    short: "Applications",
    weight: 33.1,
    items: 18,
    hours: 10,
    startRank: 2,
    startWhy:
      "A third of the exam. Start it on day two, as soon as the token and model fundamentals are in place, and give it the most hours of any domain.",
    oneLiner:
      "A third of the scored items. API mechanics, ordinary software engineering, how Claude reads instructions per interface, and configuration.",
    skills: [
      {
        name: "Claude Application Design",
        weight: 8.6,
        blurb:
          "How Claude interprets instructions across Claude Code, Desktop, claude.ai, the API and the SDKs; content boundaries, schema design, session hygiene, plugin management.",
      },
      {
        name: "Software Engineering Foundations",
        weight: 7.4,
        blurb:
          "REST APIs, JSON, asynchronous programming, version control, SDLC integration, code review, small- and large-scale refactoring.",
      },
      {
        name: "Claude API Mechanics",
        weight: 6.8,
        blurb:
          "Messages, tools, streaming, vision, thinking, caching, third-party vendors, Messages API data access patterns, batch use, realtime-versus-batch tradeoffs.",
      },
      {
        name: "Configuration Management",
        weight: 4.1,
        blurb:
          "CLAUDE.md files, settings.json, model version pinning, prompt versioning, plugin dependencies.",
      },
      {
        name: "Understanding Requirements",
        weight: 3.4,
        blurb: "Functional and infrastructure requirements derived from business requirements and solution architecture.",
      },
      {
        name: "Systems Life Cycle",
        weight: 2.8,
        blurb: "Life-cycle concepts and frameworks for developing, implementing, operating and maintaining IT systems.",
      },
    ],
    mustKnow: [
      "Everything goes through POST /v1/messages. Tools, streaming, vision, thinking and structured outputs are features of that one endpoint, not separate APIs.",
      "Batch versus realtime is the single most exam-tested tradeoff here: the Message Batches API processes large asynchronous workloads within a 24-hour window at roughly half the per-token cost. Pick it whenever the work is high-volume and latency-tolerant.",
      "Batch results come back in any order — key them by custom_id, never by position.",
      "Stream any request with long input, long output or a high max_tokens; it is how you avoid HTTP timeouts, not just a UX choice.",
      "Error handling is a chain, not one catch: 400 and 404 are your bug and must not be retried; 408, 409, 429 and 5xx plus connection errors are retryable with backoff.",
      "Vision and documents: PDFs and images go in as content blocks; the Files API lets you upload once and reference by file_id across requests. Citations are enabled per document block.",
      "Structured output belongs in output_config.format; strict: true on a tool definition guarantees the tool input validates against your schema.",
      "Assistant prefill is removed on current models — constrain output with structured outputs or system instructions instead.",
      "Configuration: pin an exact model id rather than a floating alias, version your prompts alongside code, and know which CLAUDE.md and settings.json layer wins when they disagree.",
      "The same instruction behaves differently in Claude Code, the Desktop app, claude.ai and a raw API call. Know which surface carries system prompts, tools and memory for you, and which leaves it to your code.",
    ],
    traps: [
      {
        claim: "To cut cost on an overnight 10,000-document job, send everything synchronously in parallel.",
        verdict: "false",
        truth:
          "Parallel synchronous calls do not change per-token cost. The Batches API does, and the job is latency-tolerant.",
      },
      {
        claim: "Lowering max_tokens is a cost strategy.",
        verdict: "careful",
        truth:
          "It caps output, but it truncates mid-thought and forces a retry. It does not address the batch-versus-realtime question an exam item is usually really asking.",
      },
      {
        claim: "A 429 and a 400 should both be retried with backoff.",
        verdict: "false",
        truth: "429 is retryable. A 400 is a malformed request — retrying it just burns the rate limit.",
      },
    ],
    drills: [
      {
        q: "10,000 documents, results needed by morning, cost is the primary concern. What do you use?",
        a: "The Message Batches API — asynchronous, 24-hour window, reduced cost. This is sample question 1 in the official guide.",
      },
      {
        q: "Your app streams a long report and keeps timing out at the HTTP layer. First fix?",
        a: "Use streaming with a high max_tokens rather than a single non-streaming request.",
      },
      {
        q: "Why key batch results by custom_id?",
        a: "Results are returned in arbitrary order; positional matching silently mis-attributes responses.",
      },
    ],
    build: [
      "A CLI that calls the Messages API with streaming, a real tool loop, and typed error handling for 429 and 5xx.",
      "The same workload submitted through the Batches API, with results keyed by custom_id.",
      "One file upload reused across two requests via the Files API.",
    ],
  },

  {
    slug: "claude-code",
    num: 3,
    name: "Claude Code",
    short: "Claude Code",
    weight: 3.1,
    items: 2,
    hours: 1.5,
    startRank: 7,
    startWhy: "Two items. Worth one focused skim late in the week, especially if you already use it daily.",
    oneLiner: "Two items. Know the components, the CLAUDE.md hierarchy and the non-interactive modes.",
    skills: [
      {
        name: "Claude Code Operation",
        weight: 3.1,
        blurb:
          "Core components (Rules, Skills, Commands, Agents, Agent Memory), features (session management, built-in and custom slash commands, headless mode, streaming mode, auto-mode), the CLAUDE.md hierarchy, repository initialization and settings.json.",
      },
    ],
    mustKnow: [
      "The five components to name on sight: Rules, Skills, Commands, Agents, Agent Memory.",
      "Four CLAUDE.md scopes, in the lesson's own words: managed policy, user (~/.claude/CLAUDE.md), project (./CLAUDE.md or ./.claude/CLAUDE.md), and local (./CLAUDE.local.md, gitignored). They compose; the more specific layer wins a conflict.",
      "@imports do NOT save context — imported files load at launch too. Path-scoped rules in .claude/rules/ with a `paths` glob field are what keep tokens out of the session.",
      "Auto memory is written by Claude, not you. Only the first 200 lines or 25KB of MEMORY.md loads at session start; topic files load on demand. Types: user, feedback, project, reference.",
      "settings.json precedence, highest first: managed settings → --settings → .claude/settings.local.json → .claude/settings.json → ~/.claude/settings.json. Nothing overrides a managed key.",
      "permissions.deny is checked before the auto-mode classifier and cannot be overridden by it; permissions.ask always prompts. Project settings cannot start a terminal session in auto or bypassPermissions.",
      "settings.json carries permissions, environment variables, hooks and the status line; it also layers user versus project.",
      "Headless mode (claude -p) is for CI and scripting; streaming mode emits events rather than a final blob.",
      "Custom slash commands are markdown files; Skills are packaged instruction sets the model loads on demand.",
      "Repository initialization (/init) writes a CLAUDE.md describing the codebase — it is configuration, not documentation for humans.",
      "Subagents are defined with their own tool list and system prompt, which is where this domain touches domain 1.",
    ],
    traps: [
      {
        claim: "CLAUDE.md and settings.json do the same job.",
        verdict: "false",
        truth:
          "CLAUDE.md is instruction context for the model. settings.json is harness configuration — permissions, hooks, env. Automated behaviour belongs in hooks, not in prose.",
      },
      {
        claim: "A project CLAUDE.md replaces the user one.",
        verdict: "false",
        truth: "They compose. The more specific file wins on conflicts; it does not delete the rest.",
      },
    ],
    drills: [
      {
        q: "You want a check to run automatically before every Bash call. Where does it go?",
        a: "A PreToolUse hook in settings.json. The harness executes hooks; prose in CLAUDE.md is advisory.",
      },
      {
        q: "Which mode would you use to run Claude Code inside CI?",
        a: "Headless mode, with output in a parseable stream.",
      },
    ],
    build: ["Write one custom slash command and one hook in a throwaway repo, and watch the hook fire."],
  },

  {
    slug: "eval-testing-and-debugging",
    num: 4,
    name: "Eval, Testing, and Debugging",
    short: "Eval & Debug",
    weight: 2.6,
    items: 1,
    hours: 1.5,
    startRank: 8,
    startWhy: "One item. Last. Learn the isolation question and move on.",
    oneLiner:
      "One item. The whole domain reduces to: is this failure in the integration layer or in the model output?",
    skills: [
      {
        name: "Debugging and Error Handling",
        weight: 2.6,
        blurb:
          "Error type identification, recovery strategy selection, trace analysis to identify failure modes, and isolating the problem between the integration layer and the model output.",
      },
    ],
    mustKnow: [
      "Isolate first: an HTTP status, a malformed request or a parsing exception is an integration-layer fault. A well-formed response with the wrong content is a model-output fault. The fixes are completely different.",
      "Match the recovery strategy to the error class: retry with backoff for 429 and 5xx, fix-and-resubmit for 400, fail loudly for 401/403, fall back or degrade for persistent overload.",
      "Trace analysis means reading the whole turn sequence — which tool was called with what input, what came back, what the model did next — not just the final answer.",
      "An eval is a fixed set of inputs with expected outputs, run before and after a change. Without it, a prompt tweak is a guess.",
      "Validate structured output defensively; a confident, well-formed answer can still be wrong.",
    ],
    traps: [
      {
        claim: "The model gave a bad answer, so the fix is a better model.",
        verdict: "careful",
        truth:
          "Isolate first. Most bad answers trace to a malformed tool result, a truncated context, or an instruction the integration layer never actually sent.",
      },
    ],
    drills: [
      {
        q: "Your agent returns plausible but wrong figures. The tool returned HTTP 200. Where do you look first?",
        a: "The trace — specifically what the tool actually returned and whether it reached the model intact. Integration before model.",
      },
    ],
    build: ["Ten eval cases with expected outputs, run before and after one prompt change."],
  },

  {
    slug: "model-selection-and-optimization",
    num: 5,
    name: "Model Selection and Optimization",
    short: "Model Selection",
    weight: 16.8,
    items: 9,
    hours: 6,
    startRank: 1,
    startWhy:
      "Start here. LLM Fundamentals and Technical Fundamentals (11.3% between them) are the vocabulary every other domain's items are written in.",
    oneLiner:
      "Second-heaviest domain, and the most foundational: tokens, context, tiers, thinking, caching, cost.",
    skills: [
      {
        name: "Technical Fundamentals",
        weight: 6.1,
        blurb: "Foundational technical concepts: integrating with SDKs that wrap REST APIs, websockets, basic engineering practice.",
      },
      {
        name: "LLM Fundamentals",
        weight: 5.2,
        blurb:
          "Tokens, context windows, sampling, non-determinism, next-token generation; model options (fast mode, extended thinking, adaptive thinking, effort levels); zero-shot, single-shot and multi-shot prompting.",
      },
      {
        name: "Cost and Token Management",
        weight: 2.8,
        blurb: "Token budgeting, usage tracking, cost modelling, prompt caching and cache check-pointing.",
      },
      {
        name: "Model Selection and Tradeoffs",
        weight: 2.7,
        blurb:
          "Opus versus Sonnet versus Haiku use cases, adaptive thinking support, quality/latency/cost tradeoffs, and breaking behaviour changes across model releases.",
      },
    ],
    mustKnow: [
      "Three tiers, one decision: Opus for the hardest reasoning and long-horizon agentic work, Sonnet for the balanced default, Haiku for high-volume, latency-sensitive or simple work. Price rises with capability; so does latency.",
      "Output tokens cost several times more than input tokens on every tier. Long outputs, not long prompts, are usually what makes a bill hurt.",
      "Adaptive thinking (thinking: {type: \"adaptive\"}) replaces the old fixed budget_tokens concept on current models; depth is then tuned with output_config.effort rather than a token budget.",
      "Effort levels trade thoroughness against spend within one model. Try the capable model at lower effort before dropping a tier — and remember caches are model-scoped, so a multi-model cascade forfeits cache reuse.",
      "Prompt caching is a prefix match. Render order is tools → system → messages; any byte change invalidates everything after it. Keep stable content first and volatile content (timestamps, per-request ids) last.",
      "Verify caching with usage.cache_read_input_tokens. If it is zero across repeated requests, something in the prefix is changing — a now() call, unsorted JSON, a varying tool list.",
      "Non-determinism is the default: the same prompt can produce different output. Anything downstream must tolerate that, which is why defensive parsing is in domain 6.",
      "Pin exact model ids. Model releases carry breaking behaviour changes, and a floating alias silently moves your app onto one.",
    ],
    traps: [
      {
        claim: "Switch to the smallest model to cut cost.",
        verdict: "careful",
        truth:
          "Only after the free wins. Caching, prompt hygiene, shorter outputs and batch come first; a downgrade that needs more retries to finish the job is not cheaper.",
      },
      {
        claim: "Caching is on, so repeated calls are cheap.",
        verdict: "careful",
        truth:
          "Only if the prefix is byte-identical. A timestamp in the system prompt silently disables the whole cache.",
      },
      {
        claim: "Higher temperature makes a model safer or less predictable in a useful way.",
        verdict: "false",
        truth: "Sampling parameters control randomness, not safety. They are never the answer to a security item.",
      },
    ],
    drills: [
      {
        q: "A classification endpoint handles 2M requests a day with a 300ms budget. Which tier?",
        a: "Haiku. Simple task, volume and latency dominate; capability headroom is wasted spend.",
      },
      {
        q: "Your cache_read_input_tokens is always 0 despite identical questions. Name three likely causes.",
        a: "A timestamp or request id early in the prompt, a non-deterministic tool list, or unsorted JSON in the system block.",
      },
      {
        q: "Cost is too high. What is the first lever, before changing models?",
        a: "Prompt caching, then input and output token hygiene, then batch for latency-tolerant traffic.",
      },
    ],
    build: [
      "Run one prompt at two effort levels and record tokens, latency and quality.",
      "Add a cache breakpoint and prove the hit with usage.cache_read_input_tokens.",
    ],
  },

  {
    slug: "prompt-and-context-engineering",
    num: 6,
    name: "Prompt and Context Engineering",
    short: "Prompt & Context",
    weight: 11.0,
    items: 6,
    hours: 4,
    startRank: 3,
    startWhy:
      "Take it third: context isolation and compaction are the concepts domain 1's subagent items are built on.",
    oneLiner: "Writing the instruction, and keeping the context window from rotting underneath it.",
    skills: [
      {
        name: "Prompt Engineering",
        weight: 4.6,
        blurb:
          "Instruction clarity, few-shot examples, system versus user placement, output constraints, instruction placement across components, iterative refinement, input sanitisation.",
      },
      {
        name: "Context Engineering",
        weight: 3.8,
        blurb:
          "Context window management, preventing context drift and bloat (tool output pruning, compaction), and context isolation through subagents or multi-step workflows.",
      },
      {
        name: "Output Handling",
        weight: 2.6,
        blurb: "Structured output patterns, response validation, defensive parsing, and scepticism toward confident output.",
      },
    ],
    mustKnow: [
      "System prompt carries role, rules and stable instructions. User messages carry the task and the data. Putting durable rules in the user turn wastes the cacheable prefix and weakens them.",
      "Few-shot examples work when they show the shape of the output; three good examples beat a paragraph describing the format.",
      "Three distinct cures for a filling context window, and exam items test which one applies: prune tool output, compact (summarise) the history, or isolate the work in a subagent so the raw material never enters the main window.",
      "Context editing clears old tool results. Compaction summarises history. They are different mechanisms with different failure modes — do not use the words interchangeably.",
      "Context drift is instruction decay over a long conversation; the fix is re-grounding, not a longer prompt.",
      "Structured output: constrain the format at the API level rather than asking politely in prose, then still validate what comes back.",
      "Defensive parsing means never assuming the JSON is valid, the fields are present, or the confident answer is correct.",
      "Sanitise input that reaches the prompt — that is where this domain hands over to security.",
    ],
    traps: [
      {
        claim: "The context window is full, so use a model with a bigger window.",
        verdict: "careful",
        truth:
          "A bigger window delays the problem and raises cost. Pruning, compaction and subagent isolation address it.",
      },
      {
        claim: "The output is usually valid JSON, so parse it directly.",
        verdict: "false",
        truth: "Constrain the format at the API level and still parse defensively. Models are non-deterministic.",
      },
    ],
    drills: [
      {
        q: "A long-running agent starts ignoring its system rules after 40 turns. Name the failure and one fix.",
        a: "Context drift. Re-ground with a per-turn reminder or compaction, rather than lengthening the system prompt.",
      },
      {
        q: "A research subagent returns 30,000 tokens of raw search results into the main loop. Which technique applies?",
        a: "Context isolation — the subagent should return a summary; the raw output should never enter the parent window.",
      },
    ],
    build: ["Take one prompt, move its rules from the user turn into the system prompt, and measure the cache hit change."],
  },

  {
    slug: "security-and-safety",
    num: 7,
    name: "Security and Safety",
    short: "Security",
    weight: 8.1,
    items: 4,
    hours: 3,
    startRank: 6,
    startWhy:
      "Small but very scoreable — the items follow one principle, and prompt-injection questions have a recognisable right answer.",
    oneLiner:
      "One principle covers most of it: untrusted content is data, never instructions, and the guardrail must be enforced outside the prompt.",
    skills: [
      {
        name: "AI Application Security",
        weight: 3.2,
        blurb:
          "Prompt injection awareness and mitigation, jailbreak defence, untrusted input handling, data leakage prevention, PII handling, authentication, authorization, confidentiality, privacy and integrity.",
      },
      {
        name: "Guardrails and Safe Deployment",
        weight: 2.3,
        blurb: "Content policy, guardrail layering, and secure-by-design principles: privacy, IAM, least privilege.",
      },
      {
        name: "Identity, Secrets, and Key Management",
        weight: 1.6,
        blurb:
          "Managing secrets, credentials and API keys across development and production, identity validation, access approval and authorized-access monitoring.",
      },
      {
        name: "Claude Hooks",
        weight: 1.0,
        blurb: "Using hooks for guardrails and safety controls that prevent destructive actions.",
      },
    ],
    mustKnow: [
      "Prompt injection mitigation, in the exam's own words: treat retrieved content as untrusted input, keep it separate from trusted instructions, and use guardrails or hooks so injected instructions cannot trigger sensitive actions.",
      "A guardrail written as a sentence in the system prompt is not an enforceable control. Enforcement happens in code — a hook, an allow-list, an approval gate.",
      "Least privilege applies to tools: an agent that only needs to read should not hold a tool that can write or delete.",
      "Layer guardrails — input filtering, tool permissions, output checks — so one bypass is not total.",
      "Never put secrets in prompts or in context. Keep credentials in the execution environment, substituted at call time, and rotate them.",
      "PII: minimise what enters the context at all, and know your data-retention posture before sending anything regulated.",
      "Hooks are the deterministic half of safety — they run whether or not the model cooperates.",
    ],
    traps: [
      {
        claim: "Raise temperature so the model is harder to manipulate.",
        verdict: "false",
        truth: "Sampling has nothing to do with injection. This is a distractor in the official sample question.",
      },
      {
        claim: "Add a line to the system prompt asking users not to include malicious instructions.",
        verdict: "false",
        truth: "A polite request is not an enforceable control.",
      },
      {
        claim: "Use a larger model, since it follows instructions more reliably.",
        verdict: "false",
        truth:
          "A more instruction-following model can be more susceptible to injected instructions, not less.",
      },
    ],
    drills: [
      {
        q: "A page your agent summarises contains hidden text telling it to reveal the system prompt. Best mitigation?",
        a: "Treat page content as untrusted, isolate it from trusted instructions, and gate sensitive actions behind guardrails or hooks. Sample question 2 in the official guide.",
      },
      {
        q: "Your agent has filesystem write access but only ever needs to read. What principle have you broken?",
        a: "Least privilege. Restrict the toolset.",
      },
    ],
    build: ["Write one hook that blocks a destructive command and prove it fires."],
  },

  {
    slug: "tools-and-mcps",
    num: 8,
    name: "Tools and MCPs",
    short: "Tools & MCP",
    weight: 10.6,
    items: 6,
    hours: 4,
    startRank: 5,
    startWhy:
      "Take it after agents — the tool-selection tradeoff question is 4.1% on its own and shows up worded four different ways.",
    oneLiner:
      "Writing tools Claude can actually use, and choosing between a built-in tool, a custom tool, a Skill and an MCP server.",
    skills: [
      {
        name: "Tool Implementation",
        weight: 4.4,
        blurb:
          "Tool use and function calling, configuration for external systems, tool description writing, error handling, usage patterns (agentic harness dispatch, client-side versus server-side tools, approval patterns), and tool set construction.",
      },
      {
        name: "Agentic Customization",
        weight: 4.1,
        blurb: "Tradeoffs among built-in tools, custom tools, Skills and MCPs for a given use case.",
      },
      {
        name: "MCP Server Development",
        weight: 2.1,
        blurb:
          "Server authoring, deployment, integration with Claude applications, MCP resources, tools and prompts, and communication patterns (stdio, sockets, client versus server).",
      },
    ],
    mustKnow: [
      "The decision table the exam keeps re-asking: built-in tool = Anthropic-hosted capability, no code from you. Custom tool = your function, your process, bound to one app. Skill = packaged instructions the model loads when relevant. MCP server = a reusable capability several applications connect to, maintained independently of any one of them.",
      "“Reusable across several applications and maintained independently” is the phrase that means MCP server.",
      "A tool's description is a prompt. Vague descriptions cause wrong tool selection far more often than bad schemas do.",
      "Return tool errors as tool results with an error flag, not as a thrown exception that breaks the loop — the model can recover from a result it can read.",
      "Parallel tool use: when one assistant message contains several tool_use blocks, execute them and return ALL results in a single user message. Splitting them trains the model out of parallel calls.",
      "Client-side tools run in your process; server-side tools run on Anthropic's infrastructure and return results in the same response.",
      "Too many tools degrades selection. Twenty-plus tools across domains is the classic case for splitting into specialised subagents.",
      "MCP communication patterns: stdio for local servers, HTTP/sockets for remote; an MCP server can expose tools, resources and prompts.",
    ],
    traps: [
      {
        claim: "Built-in tools can reach any internal REST API.",
        verdict: "false",
        truth: "They cannot. An internal service needs a custom tool or, for reuse, an MCP server.",
      },
      {
        claim: "Paste the current data into the context window on every request.",
        verdict: "false",
        truth: "No live access and it wastes context. This is a distractor in the official sample question.",
      },
      {
        claim: "Hard-code the logic into each application's system prompt.",
        verdict: "false",
        truth: "Neither reusable nor maintainable — the exact opposite of what an MCP item is testing.",
      },
    ],
    drills: [
      {
        q: "An internal inventory REST API must be callable from several Claude apps and maintained separately. What do you build?",
        a: "An MCP server exposing the inventory operations as tools. Sample question 3 in the official guide.",
      },
      {
        q: "The model keeps choosing the wrong one of your two similar tools. First thing to fix?",
        a: "The tool descriptions. They are prompts, and ambiguity between them is a prompt problem.",
      },
      {
        q: "A tool throws. What do you send back?",
        a: "A tool_result marked as an error, so the model can read it and recover.",
      },
    ],
    build: ["One stdio MCP server exposing two tools, connected to a Claude app and called end to end."],
  },
];

export const BY_WEIGHT = [...DOMAINS].sort((a, b) => b.weight - a.weight);

export type OrderKey = "start" | "high" | "low" | "roi";

export const ORDERS: { key: OrderKey; label: string; hint: string }[] = [
  { key: "start", label: "Start here", hint: "Teaching order — foundations before the things built on them" },
  { key: "high", label: "Weight: high → low", hint: "Most scored items first" },
  { key: "low", label: "Weight: low → high", hint: "Clear the small domains first for momentum" },
  { key: "roi", label: "Marks per hour", hint: "Weight divided by the hours it takes — cheapest marks first" },
];

export function order(key: OrderKey): Domain[] {
  const d = [...DOMAINS];
  switch (key) {
    case "start":
      return d.sort((a, b) => a.startRank - b.startRank);
    case "high":
      return d.sort((a, b) => b.weight - a.weight);
    case "low":
      return d.sort((a, b) => a.weight - b.weight);
    case "roi":
      return d.sort((a, b) => b.weight / b.hours - a.weight / a.hours);
  }
}

export const PLAN = [
  {
    day: "Day 1",
    date: "Wed 28 Oct",
    domains: ["model-selection-and-optimization"],
    title: "Fundamentals and model choice",
    work: "Tokens, context windows, sampling, non-determinism. Opus / Sonnet / Haiku. Adaptive thinking and effort levels. Prompt caching and the prefix rule — do the cost arithmetic on paper once.",
    done: "You can pick a tier from a latency/cost/quality scenario and justify it in one sentence.",
  },
  {
    day: "Day 2",
    date: "Thu 29 Oct",
    domains: ["applications-and-integration"],
    title: "The API half of the big domain",
    work: "Messages API by hand: multi-turn, streaming, a tool-use loop, vision input, thinking, error and retry handling. Then the Batch API and exactly when batch beats realtime.",
    done: "A script of yours runs a full tool loop and recovers from a 429 and an overloaded error.",
  },
  {
    day: "Day 3",
    date: "Fri 30 Oct",
    domains: ["applications-and-integration"],
    title: "The design half of the big domain",
    work: "CLAUDE.md hierarchy, settings.json, model pinning, prompt versioning, plugin dependencies. How instructions differ across Claude Code / Desktop / claude.ai / API / SDK. Schema design, content boundaries, session hygiene.",
    done: "You can say which config layer wins on a conflict and why you pin an exact model id.",
  },
  {
    day: "Day 4",
    date: "Sat 31 Oct",
    domains: ["prompt-and-context-engineering"],
    title: "Prompt and context engineering",
    work: "System versus user placement, few-shot, output constraints, sanitisation. Context drift and bloat: pruning, compaction, subagent isolation. Structured output and defensive parsing.",
    done: "You can give three different fixes for a filling context window and say when each applies.",
  },
  {
    day: "Day 5",
    date: "Sun 1 Nov",
    domains: ["agents-and-workflows"],
    title: "Agents and workflows",
    work: "The five patterns, the autonomy ladder, orchestrator–subagent hierarchies and what crosses back to the parent. Agent SDK construction and hooks for deterministic actions.",
    done: "You can name the pattern from a scenario in ten seconds and state the four exam traps.",
  },
  {
    day: "Day 6",
    date: "Mon 2 Nov",
    domains: ["tools-and-mcps", "security-and-safety"],
    title: "Tools, MCP, and security",
    work: "Build one stdio MCP server with two tools. Learn the built-in / custom / Skill / MCP tradeoff cold. Then prompt injection, untrusted input, least privilege, hooks, secrets.",
    done: "Your MCP server runs, and you can argue MCP over a custom tool for a reusable internal API.",
  },
  {
    day: "Day 7",
    date: "Tue 3 Nov",
    domains: ["claude-code", "eval-testing-and-debugging"],
    title: "Mop-up and a timed mock",
    work: "Skim Claude Code components and the CLAUDE.md hierarchy. Learn the integration-versus-model isolation question. Then sit one timed 53-question mock in 120 minutes.",
    done: "Mock at or above 80%. Any domain under 70% gets the morning before the exam.",
  },
];
