// A relative plan: no calendar dates, because the exam is not booked yet. Start on any day.
// Assumes Domain 1 is already done, about 5 hours a day, and the v1.1 blueprint weights.
// Order is by weight and by what carries no v1.0 coverage, not by domain number.

export type Day = {
  n: number;
  /** "Day 1" — deliberately relative, so the plan survives a change of exam date. */
  label: string;
  /** What the day covers, in one tag: "Domain 2 · 20%". */
  focus: string;
  hours: string;
  title: string;
  hiTitle: string;
  blocks: { mins: number; what: string; why: string }[];
};

export const DAYS: Day[] = [
  {
    n: 1,
    label: "Day 1",
    focus: "Domain 2 · 20%",
    hours: "5 h",
    title: "Applications and Integration — the heaviest domain",
    hiTitle: "Sabse bhaari domain, aur tumhara weak bhi. Isiliye sabse pehle.",
    blocks: [
      {
        mins: 70,
        what: "2.1 Messages API Mechanics — the stateless request, all seven stop reasons, the tool loop and tool_choice, thinking blocks, the streaming event order.",
        why: "5% on its own, and stop_reason comes back in Domain 4 and Domain 6. Learning it once pays three times.",
      },
      {
        mins: 60,
        what: "2.2 Application Boundary — which surface reads what, sessions (continue / resume / fork), what leaves the app, schema choice, model IDs per platform.",
        why: "The request is the boundary. Half this domain's wrong answers assume CLAUDE.md reaches the API.",
      },
      {
        mins: 60,
        what: "2.3 Configuration and SDLC — settings precedence, CLAUDE.md scopes, aliases versus pinned IDs, plugins, Claude Code in CI.",
        why: "Precedence and merging are asked directly, and the same rules reappear in Domain 3.",
      },
      {
        mins: 60,
        what: "2.4 Integration Resilience — error classes, one retry layer only, streaming defects, Files API ingestion.",
        why: "Effectively new in v1.1, and it shares its error table with Domain 4. Two domains, one read.",
      },
      {
        mins: 50,
        what: "All Domain 2 traps, then the drill runner filtered to D2.",
        why: "Close the day by testing, not by reading. A trap you can quote is a mark you keep.",
      },
    ],
  },
  {
    n: 2,
    label: "Day 2",
    focus: "Domain 6 · 15%",
    hours: "5 h",
    title: "Prompt and Context Engineering — including a brand-new subdomain",
    hiTitle: "15% ka domain, aur 6.4 bilkul naya hai — v1.0 me tha hi nahi.",
    blocks: [
      {
        mins: 60,
        what: "6.1 Context Management — context rot, bloat versus drift, clearing defaults (trigger 100K, keep 3), compaction (150K), subagent isolation, a fresh session.",
        why: "The exam asks you to match a symptom to a technique. Know which one each symptom points at.",
      },
      {
        mins: 60,
        what: "6.2 Prompt Revision — read the gap first, rewrite patched rules into one set, system versus user placement, zero / one / few-shot, constrain the output, sanitize input.",
        why: "v1.1 reframed this as closing a regression gap, which wires it straight to Domain 4.",
      },
      {
        mins: 60,
        what: "6.3 Structured Output and Defensive Parsing — what a schema guarantees, check stop_reason before parsing, the 24-hour grammar cache, SDK validation.",
        why: "Shape is guaranteed, truth is not. That single distinction answers most of the subdomain.",
      },
      {
        mins: 70,
        what: "6.4 Grounding and Source Citation — NEW IN 1.1. Answer only from the documents, return not-found, document blocks with Citations, search_result blocks, full corpus versus retrieval.",
        why: "3.75% with zero v1.0 coverage. Small surface, and easy marks once you have read it once.",
      },
      {
        mins: 50,
        what: "Domain 6 traps, then its drills.",
        why: "Grounding and structured output share wrong answers. Drilling separates them.",
      },
    ],
  },
  {
    n: 3,
    label: "Day 3",
    focus: "Domain 5 · 12%",
    hours: "5 h",
    title: "Model Selection and Optimization — and the numbers",
    hiTitle: "Yahan sabse zyada yaad rakhne wale numbers hain. Purana 5.2 Technical Fundamentals ab hai hi nahi.",
    blocks: [
      {
        mins: 70,
        what: "5.1 Generation Mechanics — tokens and the context window, why non-default temperature now returns 400, how thinking is billed, the per-model thinking table, the five effort levels.",
        why: "Thinking tokens are output tokens. Miss that and the cost questions in 5.3 go wrong too.",
      },
      {
        mins: 70,
        what: "5.2 Tier Selection and Release Planning — hard limits first, cheap-first versus capability-first, effort before tier, evals on cost per completed task, the lifecycle states and the 60-day notice.",
        why: "Absorbed the old Systems Life Cycle. Deprecation and migration are now asked here.",
      },
      {
        mins: 70,
        what: "5.3 Cost Diagnosis — the three input usage fields, finding the dominant driver, cache write and read pricing, TTL timing, breakpoint placement, token budgets.",
        why: "Reframed in v1.1 from 'how pricing works' to 'read the usage and pick the lever'. Practise reading usage.",
      },
      {
        mins: 40,
        what: "Memorise the numbers: cache 1.25x / 2x / 0.1x, minimum 512 / 1,024 / 4,096, 4 breakpoints, 20-block lookback, batch 50%, 128 MB / 256 MB / 500 MB.",
        why: "These are asked as bare recall. There is no reasoning shortcut.",
      },
      {
        mins: 50,
        what: "Domain 5 traps, then its drills.",
        why: "Do not spend a minute on REST endpoints, headers or WebSockets. The old 5.2 was deleted outright.",
      },
    ],
  },
  {
    n: 4,
    label: "Day 4",
    focus: "Domain 4 · 10%",
    hours: "5 h",
    title: "Eval, Testing and Debugging — the biggest jump in v1.1",
    hiTitle: "3% se 10% — sabse badi chhalaang. Aur 4.1 poora naya chapter hai.",
    blocks: [
      {
        mins: 90,
        what: "4.1 Evaluation Design — NEW IN 1.1. Measurable multidimensional criteria, golden sets, capability versus regression evals, the three graders, judge rubrics, calibration against human labels.",
        why: "5% with zero v1.0 coverage — the highest unknown-per-mark on the paper. Give it the longest block.",
      },
      {
        mins: 70,
        what: "4.2 Failure-Mode Diagnosis — the triage order, the stop_reason table, truncation that looks like a parser bug, refusals arriving as 200s, integration versus model.",
        why: "Every question here is 'which layer'. Answer that first and the option becomes obvious.",
      },
      {
        mins: 50,
        what: "The error table cold: 400, 401, 402, 403, 404, 409, 413, the three different 429s, 500, 504, 529.",
        why: "409 is the one 4xx you retry, and the spend-cap 429 never clears. Both are asked directly.",
      },
      {
        mins: 40,
        what: "The 400s that point into your own message history — tool_result first, thinking blocks unchanged, no prefill, the same tools array.",
        why: "These look like model bugs and are not. Recognising them is the whole skill.",
      },
      {
        mins: 50,
        what: "Domain 4 traps, then its drills.",
        why: "Pay attention to anything claiming a judge is reliable without human labels.",
      },
    ],
  },
  {
    n: 5,
    label: "Day 5",
    focus: "Domain 8 · 10%",
    hours: "5 h",
    title: "Tools and MCP",
    hiTitle: "Teen subdomain, teen saaf idea: tool banana, MCP, aur sahi mechanism chunna.",
    blocks: [
      {
        mins: 70,
        what: "8.1 Tool Design — where a tool runs, why the description matters most, tool_choice modes, returning parallel results in one message, is_error, approval before side effects, tool search past 30-50 tools.",
        why: "The largest subdomain here, and parallel-result handling is asked as a shape question.",
      },
      {
        mins: 70,
        what: "8.2 MCP primitives — tools, resources and prompts and who controls each, JSON-RPC, stdio versus Streamable HTTP, scopes, what the Messages API connector cannot do.",
        why: "Who controls what is the single most-asked MCP fact. Prompts are user-controlled.",
      },
      {
        mins: 70,
        what: "8.3 Capability Mechanism Selection — the three placing questions, check built-in tools first, custom tool versus MCP, Skills for procedures, combining mechanisms.",
        why: "Two of the guide's three official sample questions are this shape.",
      },
      {
        mins: 40,
        what: "The mechanism picker on the cheat sheet, until you can answer it without reading.",
        why: "Built-in, custom tool, Skill, MCP, hook. Five options, one line each.",
      },
      {
        mins: 50,
        what: "Domain 8 traps, then its drills.",
        why: "A Skill never grants access. An MCP server does. That confusion is worth marks.",
      },
    ],
  },
  {
    n: 6,
    label: "Day 6",
    focus: "Domain 3 · 8%",
    hours: "5 h",
    title: "Claude Code — nearly tripled in v1.1",
    hiTitle: "3.1% se 8% ho gaya, aur 3.2 naya subdomain hai. Ab halka nahi raha.",
    blocks: [
      {
        mins: 70,
        what: "3.1 Operation — the four CLAUDE.md scopes and when each loads, settings precedence, permission modes and where each can be set.",
        why: "A nested CLAUDE.md loads on demand, not at startup. auto and bypassPermissions are ignored in project files.",
      },
      {
        mins: 80,
        what: "3.2 Customization and Extension — NEW IN 1.1. Choosing between Skill, slash command, subagent, hook and plugin, writing a description that loads, the .claude-plugin/plugin.json manifest and install scopes.",
        why: "4% with no v1.0 lesson at all. You know the pieces; this is the rule for choosing between them.",
      },
      {
        mins: 50,
        what: "Sessions — continue versus resume, fork, branch, compact versus clear, rewind.",
        why: "--continue is the most recent session in this folder, which is the trap.",
      },
      {
        mins: 50,
        what: "Headless — claude -p, the three output formats, --allowedTools, dontAsk, --bare, and the two GitHub Action modes.",
        why: "json is one object at the end; stream-json is the event stream. That distinction is asked.",
      },
      {
        mins: 50,
        what: "Domain 3 traps, then its drills.",
        why: "Deny rules block in every mode, including bypassPermissions. Fix that in your head now.",
      },
    ],
  },
  {
    n: 7,
    label: "Day 7",
    focus: "Domain 7 · 8%",
    hours: "5 h",
    title: "Security and Safety — and hooks end to end",
    hiTitle: "Weight wahi 8%, par ab teen subdomain hain chaar ki jagah — har ek zyada bhaari.",
    blocks: [
      {
        mins: 70,
        what: "7.1 Prompt Injection and Jailbreak Defense — the two threat models, screening with a lightweight model, keeping third-party content in the data channel, mapping exposure, closing the output leak.",
        why: "Model behaviour is not a security control. Every right answer here sits outside the model.",
      },
      {
        mins: 80,
        what: "7.2 Deterministic Guardrails — why an instruction is not a guardrail, bare-name versus scoped deny rules, PreToolUse exit codes, the command forms patterns miss, OS sandboxing, least privilege.",
        why: "Merged two v1.0 subdomains into one, so it carries more weight than it looks.",
      },
      {
        mins: 60,
        what: "7.3 API Key and Credential Handling — the backend proxy, the key types, workspace isolation, storage, rotation, the leak response order, monitoring.",
        why: "The leak response ORDER is asked: revoke first, scrub history last.",
      },
      {
        mins: 40,
        what: "Hooks in one pass, across Domains 1, 3 and 7 together.",
        why: "Hooks are the one topic that spans three domains. Exit 1 does not block; exit 2 does.",
      },
      {
        mins: 50,
        what: "Domain 7 traps, then its drills.",
        why: "A bigger model does not resist injection better. The guide says it can be worse.",
      },
    ],
  },
  {
    n: 8,
    label: "Day 8",
    focus: "Consolidation",
    hours: "5 h",
    title: "The new subdomains, and both weak domains again",
    hiTitle: "Naye subdomains aur dono weak domains dobara. Naya kuch nahi, sirf pakka karna.",
    blocks: [
      {
        mins: 60,
        what: "Re-read the three subdomains that are new in v1.1: 4.1 Evaluation Design, 6.4 Grounding and Source Citation, 3.2 Claude Code Customization and Extension.",
        why: "12.75% of the paper between them, and none of it was in anything you studied before.",
      },
      {
        mins: 70,
        what: "Domain 1 re-check — who controls the next step, the five patterns, sectioning versus orchestrator-workers, hooks that actually block, symptom to missing pattern.",
        why: "You finished it first, so it is the stalest. It is also 17% and marked weak.",
      },
      {
        mins: 70,
        what: "Domain 2 re-check — stop_reason, the tool loop, surfaces and sessions, settings precedence, resilience.",
        why: "The heaviest domain on the paper and your other weak one. Worth two passes.",
      },
      {
        mins: 50,
        what: "The cross-domain tables: requirement to feature, and symptom to cause to fix.",
        why: "Scenario items are written across domains. These tables are how you answer them fast.",
      },
      {
        mins: 50,
        what: "All 65 traps in one pass.",
        why: "Last time you read them cold. This time you should be able to predict the correction.",
      },
    ],
  },
  {
    n: 9,
    label: "Day 9",
    focus: "First timed mock",
    hours: "5 h",
    title: "Sit a full paper against the clock",
    hiTitle: "Poora paper, ghadi ke saath, bina notes. Asli speed yahin pata chalegi.",
    blocks: [
      {
        mins: 120,
        what: "A full timed run at 1 min 43 s per item. No notes, no pausing.",
        why: "Pace is the real change in v1.1. Knowing the content and running out of time are different failures.",
      },
      {
        mins: 60,
        what: "Mark it, and write every wrong answer against its subdomain id — 2.1, 5.3, 7.2 and so on.",
        why: "A score tells you nothing. A list of subdomain ids tells you exactly what to do tomorrow.",
      },
      {
        mins: 80,
        what: "Re-read only the subdomains on that list. Nothing else.",
        why: "Re-reading what you already know feels productive and buys no marks.",
      },
      {
        mins: 40,
        what: "Redo the drills for those subdomains only.",
        why: "Confirms the gap is actually closed rather than freshly read.",
      },
    ],
  },
  {
    n: 10,
    label: "Day 10",
    focus: "Second mock, then stop",
    hours: "5 h",
    title: "Second paper, final pass, and logistics",
    hiTitle: "Doosra paper, phir sirf dohrai. Is din ke baad kuch naya nahi.",
    blocks: [
      {
        mins: 120,
        what: "A second timed run. Compare its subdomain error list against Day 9's.",
        why: "A subdomain wrong in both runs is a real gap. Wrong in one is probably pace.",
      },
      {
        mins: 60,
        what: "Fix whatever appeared on both lists.",
        why: "This is the last point at which new reading still helps.",
      },
      {
        mins: 60,
        what: "The cheat sheet end to end: the numbers, stop_reason, hooks, precedence, cost levers, MCP control, the mechanism picker.",
        why: "Recall, not learning. If something is still unknown here, leave it unknown.",
      },
      {
        mins: 40,
        what: "The 25 global traps and the elimination routine.",
        why: "This is what buys marks when two options both look right.",
      },
      {
        mins: 20,
        what: "Logistics: book the exam if it is not booked, run the OnVUE system check, check the ID name matches, clear the room.",
        why: "Cancelling or rescheduling only works up to 24 hours before. Do not discover that late.",
      },
    ],
  },
];

export type Change = {
  kind: "new" | "gone" | "deeper" | "same";
  label: string;
  detail: string;
};

export const CHANGES: Change[] = [
  {
    kind: "new",
    label: "4.1 Evaluation Design — 5%",
    detail:
      "Success criteria, golden sets, capability vs regression evals, code/model/human grading, LLM-as-judge rubrics and calibration against human labels. Nothing in v1.0 covered this.",
  },
  {
    kind: "new",
    label: "3.2 Claude Code Customization and Extension — 4%",
    detail:
      "Choosing between Skill, plugin, Rules file, hook, subagent and slash command, and packaging with .claude-plugin/plugin.json.",
  },
  {
    kind: "new",
    label: "6.4 Grounding and Source Citation — 3.75%",
    detail:
      "Answer only from supplied documents, return not-found, document blocks with the Citations feature, search_result blocks, full corpus vs retrieval.",
  },
  {
    kind: "new",
    label: "2.4 Integration Resilience — 5%",
    detail:
      "Error classes and retry decisions, layered retries multiplying traffic, streaming terminal events, Files API multi-format ingestion. Replaces v1.0's Software Engineering Foundations.",
  },
  {
    kind: "gone",
    label: "5.2 Technical Fundamentals",
    detail: "REST endpoints, headers, SDK internals and websockets. Deleted with no replacement. Stop studying it.",
  },
  {
    kind: "gone",
    label: "2.4 Software Engineering Foundations",
    detail: "JSON/HTTP basics, sync vs async, version control, code review, refactoring. Gone.",
  },
  {
    kind: "gone",
    label: "2.1 Understanding Requirements and 2.2 Systems Life Cycle",
    detail:
      "No longer standalone subdomains. Requirements folded into 1.1; model lifecycle folded into 5.2.",
  },
  {
    kind: "gone",
    label: "Strands, LangGraph, PydanticAI",
    detail: "Third-party agent frameworks are out of the guide entirely. Do not revise them.",
  },
  {
    kind: "deeper",
    label: "Hooks — now in TWO subdomains",
    detail:
      "1.2 (Agent SDK hooks) and 7.2 (guardrail hooks). New facts: permissionDecisionReason vs systemMessage, exit code 1 does not block, PreCompact.",
  },
  {
    kind: "deeper",
    label: "Prompt caching",
    detail:
      "Single, layered and rolling breakpoints; write vs read pricing; TTL; and when caching costs more than it saves.",
  },
  {
    kind: "deeper",
    label: "stop_reason",
    detail:
      "Now a section of 2.1, the entry point of 4.2, and a pre-parse check in 6.3. It is the most cross-cutting fact in the guide.",
  },
  {
    kind: "deeper",
    label: "Deny rules and sandboxing",
    detail: "Bare-name vs scoped deny rules, and where pattern matching leaks into OS-level sandboxing.",
  },
  {
    kind: "deeper",
    label: "Sessions and Files API",
    detail: "continue / resume / fork; routing each file type to the right content block.",
  },
  {
    kind: "deeper",
    label: "Claude Code in CI",
    detail: "Headless runs, explicit permissions, and how one config change lands in each environment.",
  },
  {
    kind: "same",
    label: "Still transferable from your v1.0 study",
    detail:
      "Messages API request/response shape, the tool loop, streaming SSE, vision, model tiers and the cheap-first/capability-first decision, MCP primitives, tool schema and description writing, prompt injection threat models, CLAUDE.md and settings.json precedence.",
  },
];

export type CheatRow = { k: string; v: string };
export type CheatGroup = { title: string; rows: CheatRow[] };

export const CHEAT: CheatGroup[] = [
  {
    title: "Numbers you must not get wrong",
    rows: [
      { k: "Questions / time", v: "70 (60 scored, 10 unscored) in 120 min = 1 min 43 s each" },
      { k: "Pass mark", v: "720 on a 100–1,000 scaled range" },
      { k: "Default cache TTL", v: "5 minutes, refreshed on each read. 1 hour available at a higher write price." },
      { k: "Batch discount / turnaround", v: "~50% off, results within 24 hours" },
      { k: "SDK built-in retries", v: "2 by default, on 408 / 409 / 429 / 5xx, with exponential backoff" },
      { k: "A token", v: "~3–4 characters of English" },
    ],
  },
  {
    title: "stop_reason — the most useful field on the exam",
    rows: [
      { k: "end_turn", v: "Finished normally. Exit the loop here, not on text matching." },
      { k: "tool_use", v: "Run the tool, return a tool_result with the same tool_use_id, loop again." },
      { k: "max_tokens", v: "Output was cut. Looks like a JSON parse bug. Raise max_tokens." },
      { k: "refusal", v: "Arrives as a 200. Your error handling never sees it." },
      { k: "stop_sequence / pause_turn", v: "Hit a stop sequence / the turn was paused." },
    ],
  },
  {
    title: "HTTP errors → action",
    rows: [
      { k: "400 invalid_request_error", v: "Fix the request. Never retry." },
      { k: "401 / 403", v: "Bad or unauthorised key. Fix, do not retry." },
      { k: "413 request_too_large", v: "Shrink the payload." },
      { k: "429 rate_limit_error", v: "Retry with backoff, respect retry-after." },
      { k: "500 api_error / 529 overloaded_error", v: "Retry with exponential backoff." },
    ],
  },
  {
    title: "Hooks",
    rows: [
      { k: "Can block a tool call", v: "PreToolUse only. PostToolUse runs after the call." },
      { k: "How to block", v: "Return permissionDecision \"deny\". Exit 2 for a command hook." },
      { k: "Exit code 1", v: "Does NOT block. It is a non-blocking error." },
      { k: "permissionDecisionReason", v: "Goes to the model, so it can change course." },
      { k: "systemMessage", v: "Shown to the user in the transcript." },
      { k: "PreCompact", v: "The hook for anything that must happen before history is compacted." },
    ],
  },
  {
    title: "Settings and CLAUDE.md precedence",
    rows: [
      { k: "Settings, strongest first", v: "managed → CLI args → settings.local.json → settings.json → ~/.claude/settings.json" },
      { k: "Unchangeable company rule", v: "Enterprise managed settings" },
      { k: "Nested CLAUDE.md", v: "Loads when work touches that folder, not at session start" },
      { k: "Permission modes", v: "default, acceptEdits, plan (read-only), bypassPermissions, dontAsk" },
    ],
  },
  {
    title: "Cost levers, by what dominates",
    rows: [
      { k: "output_tokens high", v: "Bound the response length" },
      { k: "output high, answer short", v: "Thinking tokens — lower budget_tokens or effort" },
      { k: "Large repeated input", v: "Prompt caching, breakpoint after the stable part" },
      { k: "cache_creation high, cache_read ~0", v: "Breakpoint is on changing content. Move it earlier." },
      { k: "Nobody waiting", v: "Batches API" },
    ],
  },
  {
    title: "MCP — who controls what",
    rows: [
      { k: "Tools", v: "Model-controlled. The model decides to call them." },
      { k: "Resources", v: "Application-controlled. The client picks, addressed by URI." },
      { k: "Prompts", v: "User-controlled. Usually surfaced as slash commands." },
      { k: "stdio", v: "Local server launched as a subprocess" },
      { k: "HTTP", v: "Remote server. Needs authentication, commonly OAuth." },
    ],
  },
  {
    title: "Pick the mechanism",
    rows: [
      { k: "Must happen every time", v: "Hook" },
      { k: "Needed sometimes, model decides", v: "Skill (the description is what triggers loading)" },
      { k: "User triggers it by name", v: "Slash command" },
      { k: "Needs its own context / restricted tools", v: "Subagent" },
      { k: "Ships to the team", v: "Plugin, via .claude-plugin/plugin.json" },
      { k: "Several Claude clients need it", v: "MCP server" },
      { k: "Only this one app needs it", v: "Custom tool" },
    ],
  },
  {
    title: "Guardrails",
    rows: [
      { k: "Instruction in CLAUDE.md", v: "Advice, not enforcement" },
      { k: "Deny rule, bare name (Bash)", v: "Removes the tool from Claude's context entirely" },
      { k: "Deny rule, scoped (Bash(rm:*))", v: "Blocks only matching calls" },
      { k: "Pattern rules", v: "Leak — different spellings, flags, wrappers, variables" },
      { k: "What closes the leak", v: "OS-level sandboxing plus least privilege" },
    ],
  },
  {
    title: "Key handling",
    rows: [
      { k: "Client-side key", v: "Never. Proxy through your backend." },
      { k: "Leak response order", v: "Revoke → replace → deploy → audit usage → find the cause" },
      { k: "Production key type", v: "Service account, workspace-scoped" },
      { k: "Admin API key", v: "Org management only. Never used for inference." },
    ],
  },
];
