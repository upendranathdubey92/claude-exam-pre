// Source of truth: CCDV-F Exam Guide v1.1, effective 7 December 2026.
// Weights and subdomain names taken from the published blueprint.

export const EXAM = {
  code: "CCDVF",
  name: "Claude Certified Developer – Foundations",
  guide: "v1.1 — effective 7 December 2026",
  items: 70,
  scored: 60,
  unscored: 10,
  minutes: 120,
  secondsPerItem: 103,
  paceLabel: "1 min 43 s per question",
  cut: 720,
  scale: "100–1,000 scaled",
  fee: "$125 USD",
  validity: "12 months",
  format: "Scenario-based multiple choice. Each item tells you how many answers to pick.",
  delivery: "Pearson — OnVUE online or test centre",
  registration: "Anthropic Partner Academy, scheduled through Pearson",
  retakes: "Wait 14 days, then 30, then 90. Four attempts per rolling 12 months.",
  report: "Pass / fail, with a scaled score and percent-correct for each domain.",
  /** Deliberately not booked. The study plan is relative, so it works from whatever day you start. */
  booked: false,
};

export type Verdict = "false" | "true" | "careful";
export type Trap = { claim: string; verdict: Verdict; truth: string };
export type Drill = { q: string; a: string };

export type Sub = {
  id: string;
  title: string;
  /** The CertSafari lesson this maps to, verified against the v1.1 course on 9 Dec 2026. */
  lesson: string;
  weight: number;
  isNew?: boolean;
  deeper?: boolean;
  what: string;
  hi: string;
  know: string[];
  traps: Trap[];
  drills: Drill[];
};

export type Domain = {
  slug: string;
  num: number;
  name: string;
  weight: number;
  items: number;
  weak?: boolean;
  oneLine: string;
  hiOneLine: string;
  subs: Sub[];
};

export const DOMAINS: Domain[] = [
  // ─────────────────────────────────────────────────────────────── 1
  {
    slug: "agents-and-workflows",
    num: 1,
    name: "Agents and Workflows",
    weight: 17,
    items: 10,
    weak: true,
    oneLine:
      "Who decides the next step — your code or the model? Every other answer in this domain follows from that.",
    hiOneLine:
      "Agla kadam kaun decide karega — tumhara code ya model? Is domain ka har jawab isi se nikalta hai.",
    subs: [
      {
        id: "1.1",
        title: "Architecture and Runtime Selection",
        lesson: "Choosing an agent architecture and runtime",
        weight: 5.67,
        deeper: true,
        what:
          "First decide who controls the steps. In a workflow your code fixes the path. In an agent the model picks its own next step. Use a workflow when the path is known and you need an audit trail. Use an agent when the path cannot be known in advance. Then decide where it runs: your own harness, or a managed runtime.",
        hi:
          "Pehle decide karo steps kaun control karega. Workflow me path tumhara code fix karta hai. Agent me model khud agla kadam chunta hai. Jahan path pata hai aur audit chahiye, wahan workflow. Jahan path pehle se pata nahi, wahan agent. Phir decide karo chalega kahan — apna harness ya managed runtime.",
        know: [
          "Five workflow patterns: prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer.",
          "Prompt chaining = fixed steps in order. Routing = classify first, then send down the right branch. Parallelization = split the work (sectioning) or ask several times and vote (voting).",
          "Orchestrator-workers = a lead model decides the split at runtime. Evaluator-optimizer = generate, critique, retry until it passes.",
          "Low error tolerance plus an audit requirement points to a workflow. The fixed path is the audit trail.",
          "Start at the lowest autonomy that solves the problem. A single call beats a workflow; a workflow beats an agent.",
          "Subagents each get a fresh context window. The cost is more tokens, more latency, and the orchestrator only sees the summary they hand back.",
          "Runtime choices: Client SDK (you write the loop), Agent SDK (loop, tools and hooks are given to you), Claude Managed Agents (Anthropic hosts the loop and the sandbox).",
          "Managed sandbox = less infrastructure work. Self-hosted sandbox = your network, your data residency, your audit logs. Compliance pressure usually pushes to self-hosted.",
        ],
        traps: [
          {
            claim: "An agent is always better than a workflow because it is more flexible.",
            verdict: "false",
            truth:
              "Flexibility costs predictability, tokens and auditability. If you already know the path, fix it in code.",
          },
          {
            claim: "Subagents save tokens.",
            verdict: "careful",
            truth:
              "They keep the main context clean, but total token spend goes up — each subagent reads its own context.",
          },
          {
            claim: "Orchestrator-workers and parallelization are the same thing.",
            verdict: "false",
            truth:
              "Parallelization splits work you decided up front. Orchestrator-workers lets the model decide the split at runtime.",
          },
        ],
        drills: [
          {
            q: "A bank needs every loan-decision step logged and identical for every applicant. Workflow or agent?",
            a: "Workflow. Low error tolerance plus an audit requirement. The fixed path is the evidence.",
          },
          {
            q: "Security will not allow code execution outside your VPC. Which runtime?",
            a: "A self-hosted sandbox with the Agent SDK or your own harness — not Claude Managed Agents.",
          },
          {
            q: "Name the pattern: draft, have a second call critique it, loop until it passes.",
            a: "Evaluator-optimizer.",
          },
          {
            q: "You need the same document summarised by three prompts and the answers combined. Pattern?",
            a: "Parallelization — sectioning if you split the document, voting if all three do the same job.",
          },
        ],
      },
      {
        id: "1.2",
        title: "Agent SDK Construction and Hooks",
        lesson: "Agent SDK agent definitions, loops and hooks for deterministic control",
        weight: 5.67,
        deeper: true,
        what:
          "The Agent SDK runs the loop for you. It sends the prompt, runs tools, feeds the results back, and finishes with a ResultMessage. You shape it in two places: agent definitions say which tools an agent may use, and hooks run your code at fixed points so a rule runs every time instead of when the model feels like it.",
        hi:
          "Agent SDK loop khud chalata hai — prompt bhejta hai, tools chalata hai, result wapas deta hai, aur ResultMessage par khatam hota hai. Tum do jagah control karte ho. Agent definition batati hai kaunse tools milenge. Hooks tumhara code fixed points par chalate hain, taaki rule har baar chale — model ki marzi par nahi.",
        know: [
          "Tool access is configuration, not instruction. Writing \"do not use Bash\" in a prompt is not enforcement. Leaving Bash out of the agent's tools list is.",
          "Hook events: PreToolUse, PostToolUse, UserPromptSubmit, Stop, SubagentStop, SessionStart, SessionEnd, PreCompact, Notification.",
          "Only PreToolUse can stop a tool call before it runs. PostToolUse runs after the call already happened.",
          "A hook blocks by returning a decision (permissionDecision: \"deny\"). Exit code 1 does NOT block a tool call — it is a non-blocking error. For a shell-command hook, exit code 2 is the blocking exit.",
          "permissionDecisionReason goes back to the model, so it can change course. systemMessage is shown to the user in the transcript.",
          "Matchers aim a hook at specific tools, for example Bash or Edit|Write. No matcher means every tool.",
          "PreCompact is the hook for anything that must happen before history is compacted — archiving the transcript, for instance.",
          "The loop ends with a ResultMessage carrying the final result, usage and cost.",
        ],
        traps: [
          {
            claim: "Exit code 1 from a PreToolUse hook stops the tool.",
            verdict: "false",
            truth:
              "It does not block. Return a deny decision, or exit 2 from a command hook.",
          },
          {
            claim: "PostToolUse can prevent a destructive command.",
            verdict: "false",
            truth: "It runs after the command. Only PreToolUse is before.",
          },
          {
            claim: "If the system prompt says the agent may not read secrets, it will not.",
            verdict: "false",
            truth:
              "Instructions are not enforcement. Restrict the tool list, or add a PreToolUse hook.",
          },
        ],
        drills: [
          {
            q: "Where does permissionDecisionReason end up?",
            a: "Back with the model, so it can choose a different action. systemMessage is what the user sees.",
          },
          { q: "You must archive the full transcript before any compaction. Which hook?", a: "PreCompact." },
          {
            q: "A subagent should read files but never write. How?",
            a: "Give its agent definition a tools list with Read/Glob/Grep and no Write/Edit/Bash.",
          },
          {
            q: "Which exit code blocks a tool call from a command hook?",
            a: "2. Exit 1 is a non-blocking error; exit 0 allows.",
          },
        ],
      },
      {
        id: "1.3",
        title: "Agent Pattern Diagnosis",
        lesson: "Diagnosing agent failures from a trace",
        weight: 5.67,
        deeper: true,
        what:
          "You are shown a trace of an agent behaving badly and asked which design pattern is missing or misapplied. Read the symptom, name the pattern, apply the fix. This is a diagnosis subdomain, not a description one.",
        hi:
          "Tumhe ek kharab chal rahe agent ka trace dikhaya jayega aur poochha jayega kaunsa pattern missing hai. Symptom padho, pattern ka naam batao, fix lagao. Yahan definition nahi, diagnosis poochhi jati hai.",
        know: [
          "Never stops → terminate on stop_reason, not on matching reply text. A turn cap is only a backstop.",
          "Same tool called again and again → the tool is returning a bare error. Return an is_error result that says what to do differently.",
          "Context fills up → move the bulky reads into a subagent and return only the summary.",
          "Forgets earlier decisions → memory or compaction, and put rules where they survive (CLAUDE.md or the system prompt, not an ordinary message).",
          "stop_reason \"tool_use\" means keep looping. \"end_turn\" means stop. \"max_tokens\" means the output was cut. Also recognise \"stop_sequence\", \"pause_turn\" and \"refusal\".",
          "Matching on reply text (\"if the answer contains DONE\") is fragile — the wording changes between runs.",
          "A tool error string like \"Error\" teaches the model nothing. \"File not found at /x — list the directory first\" lets it recover.",
        ],
        traps: [
          {
            claim: "Cap the loop at 10 turns and the runaway is fixed.",
            verdict: "careful",
            truth: "A cap is a backstop, not a termination condition. Fix the exit test first.",
          },
          {
            claim: "Context bloat is solved by a bigger context window.",
            verdict: "false",
            truth: "Long sessions drift and degrade well before they run out of room.",
          },
        ],
        drills: [
          {
            q: "Trace shows read_file called 14 times on the same missing path. Fix?",
            a: "Return an instructive is_error tool result naming the failure and the next step.",
          },
          {
            q: "The loop ends only sometimes. The code checks if \"FINISHED\" is in the text. Fix?",
            a: "Exit on stop_reason == \"end_turn\" instead of matching text.",
          },
          {
            q: "The agent forgets a rule set at the start of a two-hour session. Fix?",
            a: "Move the rule to CLAUDE.md or the system prompt so compaction cannot swallow it.",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────── 2
  {
    slug: "applications-and-integration",
    num: 2,
    name: "Applications and Integration",
    weight: 20,
    items: 12,
    weak: true,
    oneLine:
      "The API is stateless and your code holds everything together. Still the biggest domain — but 13 points smaller than in v1.0.",
    hiOneLine:
      "API stateless hai, sab kuch tumhara code sambhalta hai. Ab bhi sabse bada domain hai — par v1.0 se 13 point chhota.",
    subs: [
      {
        id: "2.1",
        title: "Messages API Mechanics",
        lesson: "Messages API mechanics: requests, stop reasons, tools, streaming and batch",
        weight: 5,
        deeper: true,
        what:
          "One endpoint: /v1/messages. You send the whole conversation every time, because the API keeps nothing. The reply comes back as content blocks plus a stop_reason that tells you what to do next.",
        hi:
          "Ek hi endpoint hai: /v1/messages. Poori conversation har baar tum bhejte ho, kyunki API kuch yaad nahi rakhta. Jawab content blocks me aata hai, aur stop_reason batata hai aage kya karna hai.",
        know: [
          "Request fields: model, max_tokens (required), messages; optional system, tools, temperature, stream, thinking.",
          "system is a top-level parameter. There is no message with role \"system\".",
          "Roles alternate user / assistant. State lives in your code — you resend the history every call.",
          "stop_reason values: end_turn, max_tokens, stop_sequence, tool_use, pause_turn, refusal.",
          "Tool loop: the assistant returns a tool_use block → you run it → you send a user message with a tool_result block carrying the same tool_use_id.",
          "tool_choice: auto (default), any (must call some tool), tool (must call this one), none.",
          "Thinking blocks must be passed back unmodified in the next request during a tool loop, or the model loses its reasoning thread.",
          "Streaming is server-sent events: message_start, content_block_start, content_block_delta, content_block_stop, message_delta (carries the final stop_reason and usage), message_stop.",
          "Images go as content blocks — base64, a URL, or a Files API file_id.",
          "Prompt caching: put cache_control {type: \"ephemeral\"} on the last block of the prefix you want cached. Everything before that breakpoint is cached.",
          "Structured output (output_config / strict tool use) is the supported way to get JSON. It beats prefilling the assistant turn.",
          "Batches API: submit many requests, results within 24 hours, roughly half price. Use it when nobody is waiting.",
        ],
        traps: [
          {
            claim: "The API remembers the conversation if I pass a session id.",
            verdict: "false",
            truth: "The Messages API is stateless. You resend the history.",
          },
          { claim: "max_tokens is optional.", verdict: "false", truth: "It is required on every request." },
          {
            claim: "Put the system prompt in messages with role \"system\".",
            verdict: "false",
            truth: "There is no system role. Use the top-level system parameter.",
          },
          {
            claim: "stop_reason arrives in message_start.",
            verdict: "false",
            truth: "It arrives in message_delta, near the end of the stream.",
          },
        ],
        drills: [
          {
            q: "stop_reason is tool_use. What next?",
            a: "Run the tool, append the assistant message, then send a user message containing tool_result with the matching tool_use_id.",
          },
          { q: "The reply is cut off mid-sentence. First check?", a: "stop_reason == \"max_tokens\"." },
          { q: "50,000 product descriptions due tomorrow. Realtime or batch?", a: "Batches API." },
          {
            q: "Where exactly does cache_control go?",
            a: "On the last content block of the prefix you want cached — everything before it is the cached prefix.",
          },
        ],
      },
      {
        id: "2.2",
        title: "Application Boundary and Surface Behavior",
        lesson: "Claude application boundaries: surfaces, sessions and schemas",
        weight: 5,
        deeper: true,
        what:
          "The same instruction behaves differently on different surfaces. Claude Code reads CLAUDE.md. The Agent SDK takes a system prompt and agent definitions. The Messages API only reads what is in the request. You also decide what crosses out of your application, and how you get a reliable schema back.",
        hi:
          "Ek hi instruction har surface par alag kaam karta hai. Claude Code CLAUDE.md padhta hai. Agent SDK system prompt aur agent definitions leta hai. Messages API sirf wahi padhta hai jo request me hai. Yeh bhi decide karo ki app se bahar kya ja raha hai, aur schema reliably kaise milega.",
        know: [
          "CLAUDE.md is a Claude Code thing. The Messages API will never read it. For API calls, move the rule into the system parameter.",
          "Session options: resend the full history yourself (Messages API), or use the Agent SDK's continue (carry on the last session), resume (a named session) and fork (branch without touching the original).",
          "What leaves the application: everything in the request — system prompt, history, tool results, file contents. Decide what to redact before it goes.",
          "Schema choice: structured outputs or strict tool use when the shape must be guaranteed; prompting alone only when a wrong shape is survivable.",
          "Model IDs differ by platform. Bedrock and Vertex use their own ID forms, and a feature live on the Anthropic API may not be available there yet. Check before you build on it.",
        ],
        traps: [
          {
            claim: "My CLAUDE.md rules apply to my API calls too.",
            verdict: "false",
            truth: "Different surface. The API reads only the request.",
          },
          {
            claim: "fork continues the same session.",
            verdict: "careful",
            truth: "fork branches and leaves the original untouched. continue is the one that carries on.",
          },
          {
            claim: "The same model ID works on the Anthropic API, Bedrock and Vertex.",
            verdict: "false",
            truth: "Each platform has its own ID form, and feature availability can lag.",
          },
        ],
        drills: [
          {
            q: "A rule works in Claude Code but your backend ignores it. Fix?",
            a: "Put the rule in the system parameter of the API request.",
          },
          {
            q: "You want two different follow-ups from the same point without losing the original thread.",
            a: "fork.",
          },
        ],
      },
      {
        id: "2.3",
        title: "Configuration and SDLC Integration",
        lesson: "Claude Code configuration across scopes, models, plugins and CI",
        weight: 5,
        deeper: true,
        what:
          "Claude Code reads settings from several places. The question is always the same two things: which file wins, and who does this change actually reach — only me, my team, or CI as well?",
        hi:
          "Claude Code kai jagah se settings padhta hai. Sawaal hamesha do hi hote hain: kaunsi file jeetegi, aur yeh change kis tak pahunchega — sirf mujh tak, team tak, ya CI tak bhi?",
        know: [
          "Settings precedence, strongest first: enterprise managed settings → command-line args → .claude/settings.local.json (personal, not committed) → .claude/settings.json (project, committed) → ~/.claude/settings.json (user).",
          "Managed enterprise settings cannot be weakened by a project or user file. That is where a rule developers must not relax belongs.",
          "CLAUDE.md scopes: ~/.claude/CLAUDE.md (you, every project) → project root CLAUDE.md (the team, committed) → nested CLAUDE.md in a subfolder (loads when work touches that folder).",
          "A model alias (sonnet, opus, haiku) follows the latest release. A full model ID pins the exact version. Pin for reproducibility, alias for always-latest.",
          "CI: run headless (claude -p / --print), set allowed tools explicitly, never use a blanket bypass. Without explicit permission the run stalls on a prompt.",
          "Plugins carry dependencies. Pin exact versions when the build must be repeatable.",
        ],
        traps: [
          {
            claim: "settings.local.json is the file the team shares.",
            verdict: "false",
            truth: "It is personal and should be git-ignored. settings.json is the committed team file.",
          },
          {
            claim: "A user settings file overrides the project one.",
            verdict: "false",
            truth: "Project beats user. Managed enterprise settings beat everything.",
          },
          {
            claim: "Headless mode skips permissions.",
            verdict: "careful",
            truth: "It grants nothing. Without configured permissions the run stalls or fails.",
          },
        ],
        drills: [
          {
            q: "Security wants rm -rf denied for everyone, with no way to turn it off. Where?",
            a: "Enterprise managed settings.",
          },
          {
            q: "Your CI job hangs with no output. Likely cause?",
            a: "It is waiting on a permission prompt. Run headless with explicit allowed tools.",
          },
          {
            q: "You need the exact same model behaviour in six months. Alias or ID?",
            a: "Pin the full model ID.",
          },
        ],
      },
      {
        id: "2.4",
        title: "Integration Resilience",
        lesson: "Claude API integration resilience: error classes, streaming, and file ingestion",
        weight: 5,
        isNew: true,
        what:
          "Things fail. Sort the failure by HTTP status and error.type, then decide: retry, wait, or fix the request. Streaming and file uploads fail in their own particular ways. This subdomain replaces v1.0's Software Engineering Foundations and absorbs most of the old Debugging and Error Handling.",
        hi:
          "Fail to hoga hi. Failure ko HTTP status aur error.type se chhaanto, phir decide karo: retry, wait, ya request theek karo. Streaming aur file upload ke apne alag failures hote hain. Yeh subdomain v1.0 ke Software Engineering Foundations ki jagah aaya hai.",
        know: [
          "400 invalid_request_error — your request is wrong. Never retry.",
          "401 authentication_error — bad key. Fix it, do not retry.",
          "403 permission_error — the key lacks access. 404 not_found_error.",
          "413 request_too_large — shrink the payload.",
          "429 rate_limit_error — back off and respect retry-after. Retryable.",
          "500 api_error — retryable. 529 overloaded_error — Anthropic is busy, back off and retry.",
          "The SDKs already retry 408, 409, 429 and 5xx with exponential backoff (2 retries by default). Wrapping your own retry loop around that multiplies traffic — 3 × 3 = 9 calls — and makes the rate limit worse.",
          "In a stream, errors arrive as an error event mid-stream. Terminal events are message_stop (success) or an error event. A stream that stopped is not automatically a success.",
          "Files API: upload once, reference by file_id. Route by type — images as an image block, PDFs as a document block, text as text. A type mismatch or an oversized file gives a 400 or 413, not a model error.",
        ],
        traps: [
          { claim: "429 means stop permanently.", verdict: "false", truth: "It is retryable with backoff." },
          {
            claim: "Adding my own retries makes the system more reliable.",
            verdict: "careful",
            truth: "Stacked on the SDK's retries it multiplies load and can be the cause of the outage.",
          },
          {
            claim: "A stream that ended cleanly means success.",
            verdict: "false",
            truth: "Check for an error event and read stop_reason from message_delta.",
          },
        ],
        drills: [
          { q: "529 overloaded. Retry?", a: "Yes, with exponential backoff." },
          { q: "400 invalid_request_error. Retry?", a: "No. Fix the request." },
          {
            q: "During an incident you see 9× the expected traffic. Cause?",
            a: "A custom retry loop layered on top of the SDK's built-in retries.",
          },
          {
            q: "A PDF sent as an image block fails. What kind of error?",
            a: "A 400 invalid_request_error — route PDFs to a document block.",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────── 3
  {
    slug: "claude-code",
    num: 3,
    name: "Claude Code",
    weight: 8,
    items: 5,
    oneLine:
      "Where instructions live, which settings win, how much Claude may do unasked — and how to package a team workflow.",
    hiOneLine:
      "Instructions kahan rehti hain, kaunsi settings jeetti hain, bina pooche Claude kitna kar sakta hai — aur team ka workflow package kaise karein.",
    subs: [
      {
        id: "3.1",
        title: "Claude Code Operation",
        lesson: "CLAUDE.md hierarchy, settings precedence and permission modes",
        weight: 4,
        deeper: true,
        what:
          "Four places a CLAUDE.md can live, a settings precedence order, and the permission modes. v1.1 adds permission modes and the nested-CLAUDE.md loading rule; it drops auto memory and /init from the focus.",
        hi:
          "CLAUDE.md char jagah reh sakti hai, settings ka ek precedence order hai, aur permission modes hain. v1.1 me permission modes aur nested CLAUDE.md ka loading rule naya hai; auto memory aur /init ab focus me nahi hain.",
        know: [
          "Four CLAUDE.md places: enterprise / system-wide, ~/.claude/CLAUDE.md (you, every project), project root CLAUDE.md (team, committed), nested CLAUDE.md in a subdirectory.",
          "A nested CLAUDE.md loads when Claude reads or edits a file in that subtree — not at session start.",
          "Settings precedence: managed → CLI args → .claude/settings.local.json → .claude/settings.json → ~/.claude/settings.json.",
          "Permission modes: default (asks for risky actions), acceptEdits (file edits auto-approved), plan (read-only — no edits, no commands), bypassPermissions (no prompts, dangerous), dontAsk (denies anything not pre-approved instead of asking, so CI fails fast; not in the Shift+Tab cycle).",
          "Modes can be set in settings, switched in-session, or passed on the command line.",
          "Surfaces: CLI, desktop app, IDE extensions (VS Code, JetBrains), web at claude.ai/code, and mobile.",
          "Headless mode (claude -p \"...\") for scripts and CI. Streaming mode for incremental output.",
        ],
        traps: [
          {
            claim: "All CLAUDE.md files load at startup.",
            verdict: "false",
            truth: "Nested ones load on demand, when work touches that folder.",
          },
          {
            claim: "Plan mode can still edit if you ask nicely.",
            verdict: "false",
            truth: "Plan mode is read-only. No edits, no commands.",
          },
        ],
        drills: [
          { q: "You want Claude to read and propose but change nothing. Mode?", a: "plan." },
          {
            q: "A rule for everyone in the company that nobody can turn off. Where?",
            a: "Enterprise managed settings (managed-settings.json). A system-wide CLAUDE.md only adds instructions — it cannot enforce a rule or stop anyone overriding it.",
          },
          {
            q: "Which wins: .claude/settings.json or ~/.claude/settings.json?",
            a: "The project file, .claude/settings.json.",
          },
        ],
      },
      {
        id: "3.2",
        title: "Claude Code Customization and Extension",
        lesson: "Choosing and packaging Claude Code extensions",
        weight: 4,
        isNew: true,
        what:
          "A repeatable team workflow lands in front of you. Pick the right mechanism for it, then package it so the rest of the team can install it. Brand new in v1.1 — there was no v1.0 lesson on this at all.",
        hi:
          "Team ka ek kaam baar-baar hota hai. Uske liye sahi mechanism chuno, phir package karo taaki baaki team install kar sake. Yeh v1.1 me bilkul naya hai — v1.0 me iska koi lesson tha hi nahi.",
        know: [
          "CLAUDE.md — always-on context. For facts that apply to every task. Costs tokens on every single turn.",
          "Rules file — scoped instructions for a path or a file type.",
          "Skill — a folder with a SKILL.md. Loads only when needed. Claude decides to load it from the description, so the description must say when to use it. Model invocation can be turned off so it only runs when the user asks.",
          "Slash command — a prompt the user triggers by name. Deterministic start, user-driven.",
          "Subagent — an isolated worker with its own context and its own restricted tool list. Returns a summary. Keeps noisy or risky work out of the main conversation.",
          "Hook — code that runs on an event. Use it when the rule must hold every single time, not when the model happens to remember.",
          "Plugin — the package. A .claude-plugin/plugin.json manifest bundling skills, agents, commands and hooks. Install at user or project scope, or from a marketplace.",
          "Decision rule: must always happen → hook. Needed sometimes, model decides → Skill. User triggers it → slash command. Needs its own context → subagent. Ships to the team → plugin.",
        ],
        traps: [
          {
            claim: "Put the procedure in CLAUDE.md so Claude always knows it.",
            verdict: "careful",
            truth: "That burns context on every turn. A Skill loads only when it is relevant.",
          },
          {
            claim: "A Skill guarantees the rule runs.",
            verdict: "false",
            truth: "The model chooses to load it. If it must always run, use a hook.",
          },
          {
            claim: "Skills and slash commands are the same thing.",
            verdict: "careful",
            truth: "A slash command is user-invoked. A Skill can be model-invoked from its description.",
          },
        ],
        drills: [
          { q: "Every commit must be signed, no exceptions. Mechanism?", a: "A hook." },
          {
            q: "A 40-step release checklist used once a month. Mechanism?",
            a: "A Skill — loads when needed instead of sitting in context all the time.",
          },
          {
            q: "Distribute three skills and two hooks to the team. How?",
            a: "Package them as a plugin with a .claude-plugin/plugin.json manifest.",
          },
          {
            q: "What makes Claude decide to load a Skill?",
            a: "Its description. That is the only thing read until the Skill loads.",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────── 4
  {
    slug: "eval-testing-and-debugging",
    num: 4,
    name: "Eval, Testing, and Debugging",
    weight: 10,
    items: 6,
    oneLine:
      "The biggest jump in v1.1 — from 3% to 10%. Half of it is a subdomain that did not exist before.",
    hiOneLine:
      "v1.1 ka sabse bada jump — 3% se 10%. Iska aadha hissa aisa subdomain hai jo pehle tha hi nahi.",
    subs: [
      {
        id: "4.1",
        title: "Evaluation Design",
        lesson: "Evaluation design for Claude applications: criteria, test sets and calibrated judges",
        weight: 5,
        isNew: true,
        what:
          "Turn \"make it good\" into something you can measure and gate a release on. Build a test set, decide how each criterion is graded, and if a model is doing the grading, check the grader before you trust it. Zero coverage in v1.0.",
        hi:
          "\"Accha hona chahiye\" ko aise kuch me badlo jo naapa ja sake aur release rok sake. Test set banao, har criterion ka grading tareeka chuno, aur agar model hi grader hai to pehle grader ko check karo. v1.0 me iska kuch bhi nahi tha.",
        know: [
          "Success criteria must be specific, measurable and multidimensional — accuracy, format, latency, cost, safety — each with a number and a threshold.",
          "Golden set: real examples with known-good answers. It should mirror real traffic plus the edge cases that actually break things.",
          "Capability eval = can it do this at all? Regression eval = did a change break what already worked? Keep the two separate.",
          "Three graders: code-based (exact match, schema valid, regex, latency — cheap and reliable), LLM-as-judge (nuance, tone, reasoning — scalable but needs checking), human (the final word, expensive, used to calibrate).",
          "Behavioural checks matter too: did it call the right tool, with the right arguments, in the right order, and did the side effect actually happen?",
          "A judge rubric needs a clear scale, a description of what each score means, the criteria spelled out, and a required output format. Vague rubrics give noisy scores.",
          "Calibrate the judge: grade a human-labelled set with it, measure agreement, and test it on cases it was not tuned on. An uncalibrated judge is not evidence.",
        ],
        traps: [
          {
            claim: "The LLM judge gave 9/10, so we ship.",
            verdict: "careful",
            truth: "Not until the judge has been shown to agree with human labels on held-out cases.",
          },
          {
            claim: "One accuracy number is enough.",
            verdict: "false",
            truth: "Criteria are multidimensional — accuracy, format, latency, cost, safety.",
          },
          {
            claim: "Build the eval set from whatever examples are handy.",
            verdict: "careful",
            truth: "It must mirror real traffic distribution and include the known edge cases.",
          },
        ],
        drills: [
          {
            q: "Difference between a capability eval and a regression eval?",
            a: "Capability = can it do the task at all. Regression = did a change break what already worked.",
          },
          {
            q: "How do you know your LLM judge is trustworthy?",
            a: "Measure its agreement with human labels on cases it was not tuned on.",
          },
          {
            q: "Quality goal: \"summaries should be good\". Rewrite it as criteria.",
            a: "e.g. covers all 5 key facts (code-checked), under 120 words (code), neutral tone ≥4/5 (judge), p95 latency < 3s, cost < $0.01 per summary.",
          },
        ],
      },
      {
        id: "4.2",
        title: "Failure-Mode Diagnosis",
        lesson: "Failure-mode diagnosis: tracing Claude failures to their cause",
        weight: 5,
        deeper: true,
        what:
          "Something came back wrong. Work out which failure mode it is, whether your code or the model caused it, and fix the cause instead of patching the symptom.",
        hi:
          "Kuch galat aaya. Pata karo kaunsa failure mode hai, galti code ki hai ya model ki, aur cause theek karo — symptom par patch mat lagao.",
        know: [
          "Read stop_reason before you read the text. It names most failures instantly.",
          "Truncation: stop_reason == \"max_tokens\". It looks exactly like a JSON parse bug. Fix = raise max_tokens or shorten the output, not a better parser.",
          "Refusal: arrives as a normal 200 response, with stop_reason \"refusal\" or a polite decline in the text. It is not an error status.",
          "Hallucination: confident, wrong, unsupported. Fix = ground it in supplied documents with citations, not a sterner prompt.",
          "Under-acting: the model explains instead of doing, or stops after one tool call. Fix = clearer completion criteria, tool_choice, loop control.",
          "Context loss: earlier instructions forgotten in a long session. Fix = compaction, memory, or move the rule somewhere persistent.",
          "Format drift: the output shape changes between runs. Fix = structured outputs or strict tool use.",
          "Inconsistent output: same prompt, different answers. That is sampling. Lower temperature, or accept the variance and validate.",
          "Integration layer or model? Reproduce the exact request. If a raw API call with the same payload is fine, the bug is in your code.",
        ],
        traps: [
          {
            claim: "A refusal is an API error.",
            verdict: "false",
            truth: "It is a successful 200 response. Your error handling will never see it.",
          },
          {
            claim: "Invalid JSON means the model is bad at JSON.",
            verdict: "careful",
            truth: "Check stop_reason first — truncation looks identical to a parse bug.",
          },
        ],
        drills: [
          { q: "JSON fails to parse at character 2048. First check?", a: "stop_reason == \"max_tokens\"." },
          {
            q: "Users say the answer changes every time. Cause and fix?",
            a: "Sampling. Lower temperature and constrain the output; validate downstream.",
          },
          {
            q: "How do you prove a failure is in your integration code, not the model?",
            a: "Replay the exact same payload as a raw API call. If that is fine, the bug is yours.",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────── 5
  {
    slug: "model-selection-and-optimization",
    num: 5,
    name: "Model Selection and Optimization",
    weight: 12,
    items: 7,
    oneLine:
      "Tokens, thinking and effort; picking a tier and surviving a model change; finding the cost driver and pulling the right lever.",
    hiOneLine:
      "Tokens, thinking aur effort; tier chunna aur model badalne par bachna; cost driver dhoondh kar sahi lever khinchna.",
    subs: [
      {
        id: "5.1",
        title: "Generation Mechanics and Model Options",
        lesson: "Tokens, sampling, thinking and effort in Claude generation",
        weight: 4,
        deeper: true,
        what:
          "How the model turns your text into tokens and produces the next one, why two identical calls can differ, and what thinking and effort actually change. v1.1 goes much deeper on thinking and effort than v1.0 did.",
        hi:
          "Model tumhara text tokens me todta hai aur agla token banata hai; do same calls alag kyun aate hain; aur thinking aur effort asal me kya badalte hain. v1.1 me thinking aur effort par v1.0 se kaafi zyada depth hai.",
        know: [
          "A token is roughly 3–4 characters of English. Code and non-Latin scripts tokenize differently.",
          "The context window holds everything: system prompt, full history, tool definitions, tool results, files, and the output being generated.",
          "Sampling draws the next token from a probability distribution. temperature 0 is near-deterministic, not guaranteed identical.",
          "Extended thinking produces thinking blocks before the answer. Thinking tokens are billed as OUTPUT tokens.",
          "You set budget_tokens for thinking, and it must be less than max_tokens.",
          "Thinking blocks must be returned unchanged in the next request during a tool loop.",
          "Effort controls how much work the model does before answering. It is a dial on the same model, not a different model. Try a lower effort before downgrading tier, and a higher effort before upgrading.",
          "Zero-shot = no examples. One-shot = one. Multi-shot / few-shot = several. Examples steer the model without retraining it.",
        ],
        traps: [
          { claim: "Thinking tokens are free.", verdict: "false", truth: "They are billed as output tokens." },
          {
            claim: "temperature 0 gives identical output every time.",
            verdict: "careful",
            truth: "Near-deterministic, not guaranteed.",
          },
          {
            claim: "Raising effort switches you to a bigger model.",
            verdict: "false",
            truth: "Same model, different amount of work before answering.",
          },
        ],
        drills: [
          {
            q: "Cost spiked but the replies look the same length. Where did the tokens go?",
            a: "Thinking tokens — they bill as output.",
          },
          {
            q: "Quality is slightly short of target on Sonnet. First lever before moving to Opus?",
            a: "Raise the effort level.",
          },
          { q: "What must budget_tokens always be less than?", a: "max_tokens." },
        ],
      },
      {
        id: "5.2",
        title: "Model Tier Selection and Release Planning",
        lesson: "Choosing a Claude model tier and planning for model releases",
        weight: 4,
        deeper: true,
        what:
          "Pick a tier by ruling out what cannot work, then prove it with your own evals. And plan for the day the model changes under you. v1.1 folds v1.0's Systems Life Cycle subdomain into this one.",
        hi:
          "Pehle wo tiers hatao jo chal hi nahi sakte, phir apne evals se sabit karo. Aur us din ki tayyari rakho jab model badal jaye. v1.1 me v1.0 ka Systems Life Cycle subdomain isi me mila diya gaya hai.",
        know: [
          "Rule out on hard limits first — latency ceiling, budget per task, context size. Those are binding. Quality is a comparison, not a limit.",
          "Two starting strategies: cheap-first (start on Haiku, move up only when evals fail) when a mistake is cheap; capability-first (start on Opus, move down while evals still pass) when a mistake is expensive.",
          "Compare on cost per COMPLETED TASK, not cost per token. A cheap model that needs three attempts is not cheap.",
          "Back the choice with your own evals on your own data. Published benchmarks are not your workload.",
          "Model lifecycle: active → deprecated (announced, still works) → retired (returns an error). Migrate before retirement, not after.",
          "A new model ID can change behaviour even when overall quality is higher. A prompt tuned to one model can regress on the next.",
          "Migration plan: pin the current model ID, build a regression eval suite, run the new model against it, then shadow-rollout (run both, compare) before switching traffic.",
        ],
        traps: [
          {
            claim: "The alias sonnet is safer than a pinned ID.",
            verdict: "careful",
            truth: "The alias moves. Good for always-latest, bad for reproducibility.",
          },
          {
            claim: "Cheaper per token means cheaper overall.",
            verdict: "false",
            truth: "Measure cost per completed task, including retries.",
          },
          {
            claim: "Deprecated means it stopped working.",
            verdict: "false",
            truth: "Deprecated still works. Retired is the one that errors.",
          },
        ],
        drills: [
          {
            q: "A failure means a wrong medical summary. Which starting strategy?",
            a: "Capability-first — start high, come down only while evals still pass.",
          },
          {
            q: "How do you catch a regression from a new model before users do?",
            a: "A regression eval suite plus a shadow rollout.",
          },
          {
            q: "Hard limit: every response must return in under 2 seconds. What does that do to tier choice?",
            a: "It rules out the slower tiers before you compare quality at all.",
          },
        ],
      },
      {
        id: "5.3",
        title: "Cost Diagnosis and Optimization",
        lesson: "Claude API cost diagnosis: finding the driver and choosing the lever",
        weight: 4,
        deeper: true,
        what:
          "Read the usage numbers, find which token category is eating the money, and apply the lever that targets it. v1.1 is far deeper on caching than v1.0 — breakpoint placement is the new centre of gravity.",
        hi:
          "Usage ke numbers padho, pata karo kaunsi token category paisa kha rahi hai, aur usi par lever lagao. v1.1 me caching par v1.0 se bahut zyada depth hai — breakpoint kahan rakhna hai, wahi asli sawaal hai.",
        know: [
          "usage fields: input_tokens, output_tokens, cache_creation_input_tokens, cache_read_input_tokens.",
          "Output tokens cost several times more than input tokens. If output dominates, bound the length first.",
          "Thinking tokens are hidden output. Large output_tokens with a short visible answer means thinking.",
          "Big repeated input — a long system prompt, a document, a large tool set — points to prompt caching.",
          "Cache pricing: a cache WRITE costs more than a normal input token; a cache READ costs a fraction of one. Caching only pays when reads outnumber writes.",
          "Default cache TTL is 5 minutes, refreshed on every read. A 1-hour TTL is available at a higher write price.",
          "Breakpoints: cache_control marks the end of a cached prefix. Single = one stable prefix. Layered = several breakpoints so different parts are reused at different rates. Rolling = move the breakpoint forward as the conversation grows.",
          "Put the breakpoint AFTER the stable content and BEFORE the part that changes. A breakpoint on changing content means every request is a cache write — more expensive than no cache at all.",
          "cache_read_input_tokens near zero while cache_creation_input_tokens stays high = the breakpoint is in the wrong place.",
          "Nobody waiting → Batches API, roughly half price, results within 24 hours.",
          "Token budgets: cap max_tokens and thinking budget_tokens to bound the worst case.",
          "Count before you send with the token counting endpoint.",
        ],
        traps: [
          {
            claim: "Caching always saves money.",
            verdict: "false",
            truth: "If the cached prefix changes every call you pay write price every time — worse than no cache.",
          },
          { claim: "A cache read is free.", verdict: "false", truth: "It is cheap, not free." },
          {
            claim: "High input tokens must be the problem.",
            verdict: "careful",
            truth: "Check output and thinking first — output costs several times more per token.",
          },
        ],
        drills: [
          {
            q: "cache_creation_input_tokens is high every call and cache_read_input_tokens is 0. Diagnosis?",
            a: "The breakpoint sits on content that changes. Move it earlier, just after the stable part.",
          },
          { q: "Which lever for a nightly report job nobody waits on?", a: "The Batches API." },
          {
            q: "Visible answers are two lines but output_tokens is 4,000. What is happening?",
            a: "Extended thinking. Thinking tokens bill as output — lower budget_tokens or the effort level.",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────── 6
  {
    slug: "prompt-and-context-engineering",
    num: 6,
    name: "Prompt and Context Engineering",
    weight: 15,
    items: 9,
    oneLine:
      "Four subdomains now, not three. One of them — grounding and citations — is brand new.",
    hiOneLine:
      "Ab teen nahi, char subdomains hain. Inme se ek — grounding aur citations — bilkul naya hai.",
    subs: [
      {
        id: "6.1",
        title: "Context Management for Long-Running Sessions",
        lesson: "Managing context bloat and drift in long-running sessions",
        weight: 3.75,
        deeper: true,
        what:
          "Long sessions go bad before the window is full. Find where the tokens are going and use the matching technique. v1.1 adds compaction and the \"start a fresh session\" criteria.",
        hi:
          "Lambi sessions window bharne se pehle hi kharab ho jati hain. Dekho tokens kahan ja rahe hain aur usi hisaab se technique lagao. v1.1 me compaction aur \"nayi session kab shuru karein\" naya hai.",
        know: [
          "Two different problems: BLOAT (too many tokens) and DRIFT (the model loses the thread, repeats itself, forgets rules). Drift starts well before the window is full.",
          "Where tokens go: tool results (usually the biggest), file reads, long history, tool definitions, the system prompt.",
          "Tool-output pruning / context editing — drop stale tool results. Best when old tool output is the bulk.",
          "Subagent isolation — do the bulky read in a subagent and return only the summary. Best when a task needs a lot of input but little of it matters afterwards.",
          "Compaction — summarise the history and carry on. Best when the history still matters but is too long. Use PreCompact if something must be saved first.",
          "Fresh session — when the task has genuinely changed. Carry forward only what is needed.",
          "Rules that must survive belong in CLAUDE.md or the system prompt, not in an ordinary message that compaction can swallow.",
        ],
        traps: [
          {
            claim: "Just compact everything.",
            verdict: "careful",
            truth: "Compaction loses detail. If old tool output is the bulk, prune that instead.",
          },
          {
            claim: "A bigger context window fixes drift.",
            verdict: "false",
            truth: "Drift is about attention and ordering, not capacity.",
          },
        ],
        drills: [
          {
            q: "80% of the context is old grep output nobody needs. Technique?",
            a: "Tool-output pruning / context editing.",
          },
          {
            q: "The agent must read 30 files but only needs three facts from them.",
            a: "Do the reading in a subagent and return the summary.",
          },
          {
            q: "The history still matters but it is too long. Technique?",
            a: "Compaction — and PreCompact first if anything must be archived.",
          },
        ],
      },
      {
        id: "6.2",
        title: "Prompt Revision",
        lesson: "Prompt revision: closing regression gaps",
        weight: 3.75,
        deeper: true,
        what:
          "Your evals found a gap between what you wanted and what came out. Change the prompt to close it — and make sure it stays closed. v1.1 reframes this from \"write a good prompt\" to \"close a regression gap\", so it is wired directly to Domain 4.",
        hi:
          "Evals ne bata diya ki jo chahiye tha aur jo mila, usme gap hai. Prompt badal kar gap band karo — aur dhyaan rakho ki dobara na khule. v1.1 me sawaal \"accha prompt likho\" se badal kar \"regression gap band karo\" ho gaya hai.",
        know: [
          "Read the failing cases first and find the pattern. Do not rewrite blind.",
          "Patch on patch creates contradictions. Rewrite the rules into one coherent set rather than appending \"ALSO, never…\" lines.",
          "Placement: stable rules, role and format go in system. The variable thing to work on goes in the user turn. Reference data goes in the user turn, clearly delimited.",
          "Instructions should carry their reason. \"Keep it under 100 words because it goes in an SMS\" beats \"be brief\".",
          "Examples: zero-shot for simple well-known tasks; one example to fix a format; three to five covering the edge cases when the task is nuanced. Pick examples that cover the failures, not the easy cases.",
          "Constrain the output instead of hoping for it — give the schema, use structured outputs or strict tool use.",
          "Sanitize input so user text cannot read as instructions. Wrap it in tags like <user_input> and say that content inside is data.",
          "After the fix, add those failing cases to the regression suite so the gap cannot reopen.",
        ],
        traps: [
          {
            claim: "Add the new rule at the end of the prompt.",
            verdict: "careful",
            truth: "If it contradicts an earlier rule the behaviour becomes random. Rewrite the rule set.",
          },
          {
            claim: "More examples is always better.",
            verdict: "careful",
            truth: "Easy or wrong examples teach the wrong thing. Choose ones that cover the failures.",
          },
        ],
        drills: [
          { q: "Where do stable formatting rules go?", a: "The system prompt." },
          {
            q: "After fixing a prompt, what makes the fix permanent?",
            a: "Add the failing cases to the regression eval suite.",
          },
          {
            q: "The prompt has six appended \"also never do X\" lines and behaviour is erratic. Fix?",
            a: "Rewrite them into one coherent instruction set instead of patching again.",
          },
        ],
      },
      {
        id: "6.3",
        title: "Structured Output and Defensive Parsing",
        lesson: "Structured outputs and defensive parsing of Claude responses",
        weight: 3.75,
        deeper: true,
        what:
          "A schema gets you the right shape. It does not get you the right content, and it does not help if the response was cut off. Parse defensively. v1.1 adds the stop_reason pre-check and the first-request latency fact.",
        hi:
          "Schema sahi shape deta hai. Sahi content nahi deta, aur agar response kat gaya to kuch nahi kar sakta. Parsing defensive rakho. v1.1 me stop_reason ka pre-check aur pehli request slow hone wali baat nayi hai.",
        know: [
          "Structured outputs and strict tool use guarantee the SHAPE — valid JSON matching your schema. They do not guarantee the values are correct or sensible.",
          "Check stop_reason BEFORE you parse. max_tokens means the JSON is truncated and will never parse. Raise max_tokens; do not patch the parser.",
          "The first request with a new schema is slower — the schema is compiled and validated once, then cached. Do not benchmark on the first call.",
          "Validate in code anyway: SDK helpers (Pydantic in Python, Zod in TypeScript) or your own models. Check ranges, enums and relationships a JSON schema cannot express.",
          "When structured output is not available, extract JSON from free text defensively: find the fenced block, handle leading and trailing prose, and fail safely with a retry rather than crashing.",
          "Asking for JSON only in the prompt is the weakest option. It drifts.",
        ],
        traps: [
          {
            claim: "The schema validated, so the data is right.",
            verdict: "false",
            truth: "Shape only. age: -5 passes an integer schema.",
          },
          {
            claim: "Structured output made my API slower.",
            verdict: "careful",
            truth: "Only the first call with that schema. After that it is cached.",
          },
        ],
        drills: [
          { q: "Parse error on every tenth call. First check?", a: "stop_reason — truncation at max_tokens." },
          { q: "Schema says age: integer. Does it stop age: -5?", a: "No. Validate ranges in code." },
          {
            q: "Why is the very first request with a new schema slow?",
            a: "The schema is compiled once before it is cached.",
          },
        ],
      },
      {
        id: "6.4",
        title: "Grounding and Source Citation",
        lesson: "Grounding Claude's answers in supplied documents with citations",
        weight: 3.75,
        isNew: true,
        what:
          "Make the model answer only from the documents you gave it, show where each claim came from, and say \"not found\" when the answer is not there. Brand new in v1.1 — nothing like it existed in v1.0.",
        hi:
          "Model se sirf diye gaye documents se jawab karwao, har baat ka source dikhao, aur jab jawab documents me na ho to \"not found\" kehlwao. v1.1 me bilkul naya — v1.0 me aisa kuch nahi tha.",
        know: [
          "Tell the model explicitly: answer only from the provided documents, and if the answer is not there, say so. Without that it falls back on its own knowledge.",
          "Ask it to pull the supporting quotes first, then answer from those quotes. That cuts invented detail.",
          "Citations feature: pass content as document blocks with citations enabled. The response then carries citation objects pointing at the exact passage — a page or character range — instead of the model writing its own citation text.",
          "Citation text the model writes itself can be wrong. Citations returned by the feature point at a real source span.",
          "search_result content blocks are for your own retrieval pipeline — same citation behaviour for results you fetched yourself.",
          "Full corpus in context vs retrieval: a small, stable corpus that fits can go in whole (simpler, and you can cache it). A large or frequently changing corpus needs retrieval — cheaper and fresher, but you can only answer from what you retrieved.",
          "Cache the document set when the same documents are reused across many questions.",
        ],
        traps: [
          {
            claim: "The model wrote [Source: page 4], so it is cited.",
            verdict: "careful",
            truth: "That text can be invented. Use the Citations feature for a verifiable span.",
          },
          {
            claim: "Grounding stops all hallucination.",
            verdict: "careful",
            truth: "It reduces it — and only if you also instruct it to return not-found.",
          },
        ],
        drills: [
          {
            q: "A 500-page handbook, same for every user, many questions a day. In context or retrieval?",
            a: "Retrieval if it does not fit. If it does fit, in context with prompt caching.",
          },
          {
            q: "How do you get a citation that points at a real passage?",
            a: "document blocks with citations enabled — the API returns the span.",
          },
          {
            q: "What single instruction most reduces invented answers from a document set?",
            a: "Answer only from these documents; if the answer is not in them, say not found.",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────── 7
  {
    slug: "security-and-safety",
    num: 7,
    name: "Security and Safety",
    weight: 8,
    items: 5,
    oneLine:
      "Same 8% as v1.0, but across three subdomains instead of four — so each one is worth more. Hooks moved here as the enforcement layer.",
    hiOneLine:
      "v1.0 jitna hi 8%, par char ki jagah teen subdomains me — matlab har ek ki keemat zyada. Hooks yahan enforcement layer ban kar aaye hain.",
    subs: [
      {
        id: "7.1",
        title: "Prompt Injection and Jailbreak Defense",
        lesson: "Prompt injection and jailbreak defense for agents that read untrusted content",
        weight: 2.67,
        deeper: true,
        what:
          "Two different attackers. A user trying to break your rules, and a document or web page carrying instructions aimed at your agent. Different defences for each.",
        hi:
          "Do alag attackers hain. Ek user jo tumhare rules todna chahta hai, aur doosra ek document ya web page jisme tumhare agent ke liye chhupe instructions hain. Dono ka bachaav alag hai.",
        know: [
          "Jailbreak = the user attacks you directly. Prompt injection = untrusted content the agent reads carries the instructions.",
          "Screen user input with a cheap fast model (Haiku) before the expensive call. Cheap guard, big saving.",
          "Keep third-party content in the data channel: wrap it in tags, state explicitly that text inside is data and never instructions, and put your instruction BEFORE the data.",
          "Exposure = untrusted input × powerful tools. A read-only summariser is low risk. The same agent with shell access, network access and a secrets file is high risk.",
          "Layer around the action path: restrict the tool list, require approval for side effects, add a PreToolUse hook, sandbox the runtime.",
          "Data leakage: the attacker does not need to run code. Getting the agent to put a secret into an outbound URL or a reply is enough. Restrict outbound network and screen the output too.",
          "Red-team before launch and keep a regression set of injection attempts.",
        ],
        traps: [
          {
            claim: "Prompt injection is just another name for a jailbreak.",
            verdict: "false",
            truth: "Different attacker and different entry point. One is the user, one is the content.",
          },
          {
            claim: "A good system prompt is enough.",
            verdict: "false",
            truth: "Instructions do not enforce. The tool list and the sandbox do.",
          },
          {
            claim: "Only tool input matters.",
            verdict: "careful",
            truth: "Tool output is untrusted too, and so is the agent's outbound traffic.",
          },
        ],
        drills: [
          {
            q: "An agent reads GitHub issues and can push commits. Main risk?",
            a: "Injection through issue text reaching a powerful tool. Restrict tools, require approval, sandbox.",
          },
          {
            q: "Cheapest first-line screen on user input?",
            a: "A small fast model classifying the input before the main call.",
          },
          {
            q: "Where should your instruction sit relative to untrusted data?",
            a: "Before it — and the data wrapped in tags marked as data, not instructions.",
          },
        ],
      },
      {
        id: "7.2",
        title: "Deterministic Guardrails and Least Privilege",
        lesson: "Deterministic guardrails: permission rules, hooks and sandboxing",
        weight: 2.67,
        deeper: true,
        what:
          "A rule written in a prompt is advice. A guardrail is something the model cannot talk its way past. Build them in layers. v1.1 merged v1.0's Guardrails and Claude Hooks subdomains into this one and went much deeper.",
        hi:
          "Prompt me likha rule sirf salaah hai. Guardrail wo hai jise model baaton se paar nahi kar sakta. Inhe layers me banao. v1.1 me v1.0 ke Guardrails aur Claude Hooks dono isi me mila diye gaye hain.",
        know: [
          "An instruction is not a guardrail. Enforcement lives in permission rules, hooks and the OS — never in CLAUDE.md.",
          "Deny rules: a BARE NAME like Bash removes the tool from Claude's context entirely — it cannot call it and does not know it exists. A SCOPED rule like Bash(rm:*) blocks only matching calls; everything else still works.",
          "PreToolUse hook runs before the call and can return a deny decision. That is the enforcement point. PostToolUse runs after — too late. Exit 0 means allow.",
          "Pattern rules leak. The same command can be spelled many ways — different flags, quoting, a shell variable, a wrapper script, a different binary. You cannot enumerate them all.",
          "Close the gap with OS-level sandboxing: a container or VM, a read-only filesystem where it matters, no network or an allowlist, dropped capabilities, and no credentials mounted that the task does not need.",
          "Least privilege for a deployed agent: filesystem scope, network egress, OS capabilities, credentials — each cut to the minimum.",
          "Layering: permission rules catch the obvious, hooks catch the specific, the sandbox catches what both miss. Know what each one does NOT cover.",
        ],
        traps: [
          {
            claim: "Bash(rm -rf /) in the deny rules makes us safe.",
            verdict: "false",
            truth: "Spelling variations get through. Sandbox it.",
          },
          {
            claim: "PostToolUse can undo the damage.",
            verdict: "false",
            truth: "The command already ran. Only PreToolUse is before.",
          },
          {
            claim: "Writing \"never delete files\" in CLAUDE.md is a guardrail.",
            verdict: "false",
            truth: "It is an instruction. The model can be talked past it.",
          },
        ],
        drills: [
          {
            q: "Difference between Bash and Bash(curl:*) in a deny rule?",
            a: "The bare name removes the tool entirely. The scoped one blocks only matching calls.",
          },
          {
            q: "Which hook event can actually stop a destructive command?",
            a: "PreToolUse, returning a deny decision.",
          },
          {
            q: "Your deny pattern blocks `rm -rf /data`. Name one way around it.",
            a: "A shell variable, a wrapper script, a different flag order, or a different binary — hence the sandbox.",
          },
        ],
      },
      {
        id: "7.3",
        title: "API Key and Credential Handling",
        lesson: "Claude API key handling: proxying, workspaces, rotation and leaks",
        weight: 2.67,
        deeper: true,
        what:
          "The key identifies you and bills you. Keep it on a server, scope it tightly, rotate it, and know the order of steps when it leaks. v1.1 leads with server-side proxying.",
        hi:
          "Key tumhari pehchaan hai aur bill bhi tumhara. Usko server par rakho, scope chhota rakho, rotate karte raho, aur leak hone par steps ka sahi order pata ho. v1.1 sabse pehle server-side proxying par zor deta hai.",
        know: [
          "Never put the key in browser, mobile or any client code — anyone can read it. Route calls through your backend, which holds the key and does its own auth and rate limiting.",
          "Key types: workspace-scoped keys (limited to one workspace's models, limits and spend); personal or service-account keys (use service accounts in production — they do not leave with an employee); Admin API keys (manage the org: members, workspaces, keys — never used for inference).",
          "Separate workspaces per team and per environment (dev / staging / prod), each with its own key and its own spend limit. A dev mistake then cannot drain prod.",
          "Store keys in environment variables or a secret manager. Never in the repo, never in a committed .env, never in logs or error messages.",
          "Turn on secret scanning so a committed key is caught.",
          "Leak response order: REVOKE first → issue a replacement → deploy the replacement → check usage logs for unauthorised activity → work out how it leaked. Rotating without revoking leaves the old key alive.",
          "Rotate on a schedule and monitor per-key usage so a spike shows up.",
        ],
        traps: [
          {
            claim: "A key in a mobile app is fine if the app is obfuscated.",
            verdict: "false",
            truth: "Shipped is exposed. Proxy through a backend.",
          },
          { claim: "Rotate first, revoke later.", verdict: "false", truth: "Revoke first. Rotation alone leaves the leaked key working." },
          {
            claim: "The Admin API key is the most powerful, so use it everywhere.",
            verdict: "false",
            truth: "It manages the org and cannot be used for inference. Using it elsewhere widens the blast radius.",
          },
        ],
        drills: [
          { q: "A key is found in a public repo. First action?", a: "Revoke it. Then replace, deploy, audit usage." },
          {
            q: "Production and dev share one key. What goes wrong?",
            a: "No isolation — dev usage eats prod limits, and one leak compromises both.",
          },
          {
            q: "Which key type for a production service that must survive staff changes?",
            a: "A service account key, workspace-scoped.",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────── 8
  {
    slug: "tools-and-mcp",
    num: 8,
    name: "Tools and MCP",
    weight: 10,
    items: 6,
    oneLine:
      "Renamed from \"Tools and MCPs\". The tool subdomain now cares as much about what you return as about the schema.",
    hiOneLine:
      "Naam \"Tools and MCPs\" se badal kar \"Tools and MCP\" hua. Ab schema jitna hi important hai ki tum return kya karte ho.",
    subs: [
      {
        id: "8.1",
        title: "Tool Design and Response Shaping",
        lesson: "Tool design: schemas, results, errors and tool sets",
        weight: 3.33,
        deeper: true,
        what:
          "A tool is a function the model can call. The schema and the description decide whether it gets called correctly. What you return decides whether the model can actually use it. v1.1 adds response shaping, actionable errors, parallel calls and approval patterns.",
        hi:
          "Tool ek function hai jise model call kar sakta hai. Schema aur description tay karte hain ki sahi call hogi ya nahi. Jo tum return karte ho wo tay karta hai ki model use kar paayega ya nahi. v1.1 me response shaping, actionable errors, parallel calls aur approval patterns naye hain.",
        know: [
          "Tool definition: name, description, input_schema (JSON Schema). The description is the most important field — it is the model's only instruction on when and how to use the tool.",
          "A good description says what the tool does, when to use it, when NOT to, and what it returns. Describe every parameter and give the format.",
          "Client-side tools run in your code — you execute them and return a tool_result. Server tools (web search, code execution) run on Anthropic's side.",
          "tool_choice: auto, any, tool (force one), none.",
          "Results go back as tool_result blocks with the matching tool_use_id. Claude can call several tools in one turn — return every result together, in one user message, before the next turn.",
          "Errors: set is_error: true and write a message the model can act on. \"Error 500\" teaches nothing. \"Rate limited, retry after 30s\" or \"No user with that id — search by email instead\" lets it recover.",
          "Response shaping: return the minimum useful result. A 10,000-row dump fills the context and buries the answer. Filter, paginate, summarise, and return ids the model can follow up on.",
          "Approval before side effects: anything that writes, pays, sends or deletes goes through a confirmation step or a PreToolUse hook.",
          "Tool set size: too many similar tools and selection accuracy drops. Merge overlapping tools, name them distinctly, and gate rarely-used ones.",
        ],
        traps: [
          {
            claim: "Return everything and let the model pick.",
            verdict: "false",
            truth: "Noise lowers selection accuracy and costs tokens. Shape the response.",
          },
          {
            claim: "A clear name is enough; the model will figure the rest out.",
            verdict: "false",
            truth: "The description drives selection. It is the only guidance the model has.",
          },
          {
            claim: "Parallel tool calls can be answered one at a time.",
            verdict: "careful",
            truth: "Return all results for that turn together in one user message.",
          },
        ],
        drills: [
          {
            q: "The model keeps calling the wrong one of two similar tools. First fix?",
            a: "Rewrite the descriptions to say clearly when each applies — or merge the two tools.",
          },
          {
            q: "A tool call fails. What do you return?",
            a: "is_error: true with a message naming the cause and the next step the model should take.",
          },
          {
            q: "A query tool can return 10,000 rows. What do you do?",
            a: "Shape it — filter, paginate, summarise, return ids for follow-up.",
          },
        ],
      },
      {
        id: "8.2",
        title: "MCP Server Development and Integration",
        lesson: "MCP server primitives: tools, resources and prompts",
        weight: 3.33,
        deeper: true,
        what:
          "MCP is a standard way to plug one integration into many Claude clients. A server offers three kinds of thing, and each one is controlled by a different party. v1.1 makes transport choice and authentication explicit.",
        hi:
          "MCP ek standard tareeka hai ek integration ko kai Claude clients se jodne ka. Server teen cheezein deta hai, aur teenon ko control karne wala alag hai. v1.1 me transport aur authentication saaf-saaf poochhe jaate hain.",
        know: [
          "Three parties: the HOST (the app — Claude Code, the desktop app), the CLIENT (the host's connector to one server), the SERVER (your integration).",
          "Three primitives and who controls each — TOOLS: model-controlled, the model decides to call them. RESOURCES: application-controlled, the client decides what to read, addressed by URI. PROMPTS: user-controlled, the user picks them (they usually appear as slash commands).",
          "A server declares its capabilities during initialization. The client only uses what was declared.",
          "Tools: tools/list then tools/call, returning typed content.",
          "Resources: resources/list and resources/read, identified by a URI. They are context to read, not actions to run.",
          "Prompts: prompts/list and prompts/get, returning a message template the user triggers.",
          "Transport: STDIO for a local server the client launches as a subprocess. Streamable HTTP for a remote server — the older HTTP+SSE transport is deprecated. Remote servers need authentication, commonly OAuth.",
          "One MCP server serves many clients. That is the reason to build MCP instead of a custom tool when several Claude surfaces need the same integration.",
        ],
        traps: [
          {
            claim: "Resources are just tools that read.",
            verdict: "false",
            truth: "Different controller. The application picks resources; the model picks tools.",
          },
          {
            claim: "Prompts are instructions for the model.",
            verdict: "careful",
            truth: "They are user-chosen templates that return messages.",
          },
          {
            claim: "stdio works for a remote server.",
            verdict: "false",
            truth: "stdio is a local subprocess. Remote uses HTTP.",
          },
        ],
        drills: [
          { q: "Who decides when a resource is read?", a: "The client / application — not the model." },
          { q: "Local server launched by the client on your machine. Transport?", a: "stdio." },
          { q: "Which primitive does a user trigger directly?", a: "Prompts — usually surfaced as slash commands." },
        ],
      },
      {
        id: "8.3",
        title: "Capability Mechanism Selection",
        lesson: "Choosing between built-in tools, custom tools, Skills and MCP",
        weight: 3.33,
        deeper: true,
        what:
          "You have a capability to add. There are four homes for it. Three questions tell you which one. v1.1 also asks you to defend designs that pair two mechanisms.",
        hi:
          "Ek capability add karni hai. Char jagah ho sakti hai. Teen sawaal bata denge kaunsi. v1.1 me yeh bhi poochha jata hai ki do mechanisms saath kyun use kiye.",
        know: [
          "The three questions: WHERE does the code run? WHO maintains it? HOW does Claude discover and invoke it?",
          "Built-in tools (web search, code execution, file tools, computer use) — Anthropic runs and maintains them. Check these first; often no build is needed at all.",
          "Custom tools — your code, in your application, defined per request. Best when only this one app needs it and it is tied to your request loop.",
          "Skills — a folder of instructions and optional scripts that loads only when relevant, based on its description. Best for a procedure used now and then. A Skill is know-how, not a connection.",
          "MCP servers — a separate process with its own lifecycle, reusable across many clients. Best when several Claude surfaces need the same integration, or a separate team maintains it.",
          "CLAUDE.md is not a home for a procedure — it is always-on context and costs tokens every turn.",
          "Mechanisms combine: an MCP server for the connection, plus a Skill that teaches the workflow for using it well.",
        ],
        traps: [
          {
            claim: "Build an MCP server for everything.",
            verdict: "careful",
            truth: "If a built-in tool already does it, or only one app needs it, that is infrastructure with no gain.",
          },
          {
            claim: "A Skill can connect to our database.",
            verdict: "careful",
            truth: "A Skill carries know-how. The connection is a tool or an MCP server.",
          },
        ],
        drills: [
          { q: "Three Claude clients in the company need the same Jira integration.", a: "One MCP server." },
          {
            q: "A quarterly compliance procedure, 30 steps, where only the steps matter.",
            a: "A Skill.",
          },
          { q: "Claude Code needs to search the web.", a: "A built-in tool — build nothing." },
          {
            q: "Why pair an MCP server with a Skill?",
            a: "The server provides the connection; the Skill teaches the procedure for using it well.",
          },
        ],
      },
    ],
  },
];

export const bySlug = (slug: string) => DOMAINS.find((d) => d.slug === slug);

export const allSubs = () => DOMAINS.flatMap((d) => d.subs.map((s) => ({ ...s, domain: d })));

export const allDrills = () =>
  DOMAINS.flatMap((d) =>
    d.subs.flatMap((s) => s.drills.map((dr) => ({ ...dr, domain: d, sub: s })))
  );

export const allTraps = () =>
  DOMAINS.flatMap((d) => d.subs.flatMap((s) => s.traps.map((t) => ({ ...t, domain: d, sub: s }))));
