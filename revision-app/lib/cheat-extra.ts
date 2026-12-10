// Cross-domain cheat tables, the same data as the PDF cheat sheet (docs-verified 21 Nov 2026; VOLATILE rows move).

export type NumberRow = { topic: string; fact: string; label: string };
export type PickerRow = { stem: string; use: string; sub: string };
export type SymptomRow = { symptom: string; cause: string; fix: string };

export const NUMBERS: NumberRow[] = [
  {
    "topic": "Questions / time",
    "fact": "70 items (60 scored + 10 unscored) in 120 minutes = 1 min 43 s each",
    "label": "GUIDE"
  },
  {
    "topic": "Pass mark",
    "fact": "720 on a 100-1,000 scaled range, criterion-referenced",
    "label": "GUIDE"
  },
  {
    "topic": "Fee / validity",
    "fact": "$125 USD per attempt, certificate valid 12 months",
    "label": "GUIDE"
  },
  {
    "topic": "Retakes",
    "fact": "14 days after the 1st fail, 30 after the 2nd, 90 after the 3rd; 4 attempts per rolling 12 months",
    "label": "GUIDE"
  },
  {
    "topic": "A token",
    "fact": "about 3-4 characters of English",
    "label": "DOCS"
  },
  {
    "topic": "SDK built-in retries",
    "fact": "2 by default, on 408 / 409 / 429 / 5xx, with exponential backoff",
    "label": "DOCS"
  },
  {
    "topic": "Batches API",
    "fact": "about 50% off; up to 100,000 requests or 256 MB; most finish under 1 h; expires at 24 h; results kept 29 days; workspace-scoped; no stream: true",
    "label": "DOCS"
  },
  {
    "topic": "Prompt cache TTL",
    "fact": "5 minutes by default, refreshed free on every hit; 1 hour optional at a higher write price",
    "label": "DOCS"
  },
  {
    "topic": "Prompt cache price",
    "fact": "write 1.25x (5-min) or 2x (1-h) of base input; read about 0.1x, but 0.05x on Opus 5.5 and 0.025x on Fable 5.1 / Mythos 5.1",
    "label": "DOCS / VOLATILE"
  },
  {
    "topic": "Minimum cacheable prefix",
    "fact": "512 tokens on Opus 5.5 / Sonnet 5.5 / Haiku 5.5, 1,024 on Sonnet 5 / 4.6 / 4.5, 4,096 on Haiku 4.5. Below it the prefix is SILENTLY not cached, with no error",
    "label": "DOCS / VOLATILE"
  },
  {
    "topic": "Cache structure",
    "fact": "max 4 breakpoints; 20-block lookback; prefix order is tools then system then messages",
    "label": "DOCS"
  },
  {
    "topic": "Request size limits",
    "fact": "Messages 128 MB on the current errors page (older material says 32 MB), Batch 256 MB, Files 500 MB. Over the limit is a 413",
    "label": "DOCS"
  },
  {
    "topic": "Stop reasons",
    "fact": "Seven: end_turn, max_tokens, stop_sequence, tool_use, pause_turn, refusal, model_context_window_exceeded. stop_details is null for all but refusal",
    "label": "DOCS"
  },
  {
    "topic": "SDK retry stacking",
    "fact": "A 6-attempt helper around the SDK's 3 attempts is 18 requests for one failure. Keep one layer",
    "label": "DOCS"
  },
  {
    "topic": "Managed Agents limits",
    "fact": "Delegation is 1 level deep (else 400); 25 child threads per session; 20 predefined agents; inline agents are on by default and inherit the lead's MCP servers",
    "label": "DOCS / VOLATILE"
  },
  {
    "topic": "Vision limits",
    "fact": "JPEG, PNG, GIF (first frame), WebP; max 8000x8000 px (2000x2000 if more than 20 images); up to 600 images per request (100 on 200K-context models); 10 MB base64 per image (5 MB on Bedrock / Google Cloud)",
    "label": "DOCS"
  },
  {
    "topic": "Context window",
    "fact": "current lineup 1M tokens; Haiku 4.5 and older models 200K",
    "label": "DOCS / VOLATILE"
  },
  {
    "topic": "Max output",
    "fact": "128K synchronous on current models; up to 300K on Batches with a beta header",
    "label": "DOCS / VOLATILE"
  },
  {
    "topic": "Effort levels",
    "fact": "low, medium, high, xhigh, max. API default high (Opus 5.5 and Haiku 5.5 default to medium)",
    "label": "DOCS / VOLATILE"
  },
  {
    "topic": "Fast mode",
    "fact": "up to 2.5x output tokens per second, not time-to-first-token; same model; premium price; Opus / Fable only; beta",
    "label": "DOCS / VOLATILE"
  },
  {
    "topic": "Compaction / clearing",
    "fact": "server compaction triggers at 150K input tokens; tool-result clearing at 100K",
    "label": "DOCS / VOLATILE"
  },
  {
    "topic": "Claude Code auto memory",
    "fact": "first 200 lines or 25 KB loaded each session",
    "label": "DOCS"
  },
  {
    "topic": "API key expiry presets",
    "fact": "3 h, 1 day, 7 days, 30 days, custom, never",
    "label": "DOCS"
  }
];

export const PICKER: PickerRow[] = [
  {
    "stem": "Overnight, non-urgent, large volume, cost first",
    "use": "Message Batches API",
    "sub": "2.1 / 5.3"
  },
  {
    "stem": "The same long prefix is reused every call",
    "use": "Prompt caching, stable content before the breakpoint",
    "sub": "2.1 / 5.3"
  },
  {
    "stem": "The pipeline must get valid JSON",
    "use": "Structured outputs (output_config.format)",
    "sub": "6.3"
  },
  {
    "stem": "Tool arguments must match the schema exactly",
    "use": "strict: true on the tool definition",
    "sub": "8.1"
  },
  {
    "stem": "Users should see text as it is generated",
    "use": "Streaming over SSE",
    "sub": "2.1"
  },
  {
    "stem": "Faster output from Opus or Fable, cost is fine",
    "use": "Fast mode. Tokens per second, not TTFT",
    "sub": "5.2"
  },
  {
    "stem": "Simple, high-volume task, cheaper and faster",
    "use": "Smaller tier (Haiku) or a lower effort level",
    "sub": "5.2"
  },
  {
    "stem": "The hardest reasoning the product has",
    "use": "Higher tier plus higher effort (xhigh / max), generous max_tokens",
    "sub": "5.2"
  },
  {
    "stem": "One integration shared by many apps or clients",
    "use": "MCP server",
    "sub": "8.2 / 8.3"
  },
  {
    "stem": "A procedure or house style Claude should follow",
    "use": "Skill. The description is what makes it load",
    "sub": "3.2 / 8.3"
  },
  {
    "stem": "It must never do X",
    "use": "Hook, deny rule or sandbox. Not a line in the prompt",
    "sub": "1.2 / 7.2"
  },
  {
    "stem": "Untrusted web or document content enters the loop",
    "use": "Keep it in the data channel, screen it, least privilege, approval before side effects",
    "sub": "7.1"
  },
  {
    "stem": "Context is too big, the agent forgets",
    "use": "Prune with context editing, clear, compact, isolate in subagents, write notes",
    "sub": "6.1"
  },
  {
    "stem": "Fixed, auditable steps, low error tolerance",
    "use": "Workflow: chaining or routing. The fixed path is the audit trail",
    "sub": "1.1"
  },
  {
    "stem": "The steps cannot be known in advance",
    "use": "Agent, with explicit stop conditions",
    "sub": "1.1"
  },
  {
    "stem": "Team-wide Claude Code configuration",
    "use": "Commit .claude/settings.json and CLAUDE.md; personal settings go in the .local files",
    "sub": "2.3 / 3.1"
  },
  {
    "stem": "Run Claude Code in CI",
    "use": "claude -p with --output-format json and an explicit --allowedTools list",
    "sub": "2.3 / 3.1"
  },
  {
    "stem": "Moving to a newer model",
    "use": "Regression evals plus a shadow rollout. Read the migration guide first",
    "sub": "5.2"
  },
  {
    "stem": "Answer only from the documents we supply",
    "use": "Document content blocks with Citations; instruct it to return not-found",
    "sub": "6.4"
  },
  {
    "stem": "Prove the quality is good enough to ship",
    "use": "Golden set, the right grader per criterion, and a release gate",
    "sub": "4.1"
  },
  {
    "stem": "Many different file types into one pipeline",
    "use": "Files API, routing each type to the correct content block",
    "sub": "2.4"
  },
  {
    "stem": "Traffic multiplied during an incident",
    "use": "One retry layer only. The SDK already retries twice",
    "sub": "2.4"
  }
];

export const SYMPTOMS: SymptomRow[] = [
  {
    "symptom": "429 with a retry-after header",
    "cause": "Rate limit (RPM / ITPM / OTPM)",
    "fix": "Wait for retry-after and back off. Cache reads do not count toward ITPM on most models, or move to Batches"
  },
  {
    "symptom": "429 with no retry-after, retries keep failing",
    "cause": "Spend limit reached",
    "fix": "Raise the limit. Retrying will never help"
  },
  {
    "symptom": "529 overloaded_error",
    "cause": "API is overloaded",
    "fix": "Exponential backoff, then a fallback"
  },
  {
    "symptom": "400 immediately after a model upgrade",
    "cause": "A removed feature: prefill, budget_tokens",
    "fix": "Migrate to structured outputs or adaptive thinking"
  },
  {
    "symptom": "413 request_too_large",
    "cause": "The payload is over the byte limit (128 MB on Messages, 256 MB on Batch)",
    "fix": "Files API upload plus file_id, resize images, or split it. Retrying the same bytes always fails"
  },
  {
    "symptom": "JSON is cut off halfway",
    "cause": "max_tokens was hit",
    "fix": "Check stop_reason before parsing. Raise max_tokens"
  },
  {
    "symptom": "Looks like a parsing bug but the JSON is fine",
    "cause": "Truncation",
    "fix": "stop_reason is max_tokens. It is not the parser"
  },
  {
    "symptom": "The model refused, but HTTP was 200",
    "cause": "A refusal arrives as a successful response",
    "fix": "stop_reason is refusal. Your error handling never sees it"
  },
  {
    "symptom": "The answer ignores earlier turns",
    "cause": "The harness did not resend the history",
    "fix": "The Messages API is stateless. Send the whole history every call"
  },
  {
    "symptom": "The cache never hits",
    "cause": "The prefix changes every call: a timestamp in the system prompt, reordered tools",
    "fix": "Move everything dynamic after the breakpoint"
  },
  {
    "symptom": "Cost spikes inside an agent",
    "cause": "Bulky tool outputs and a growing context",
    "fix": "Prune outputs, use clearing or compaction, isolate bulky reads in subagents"
  },
  {
    "symptom": "The agent obeys instructions found in a web page",
    "cause": "Indirect prompt injection",
    "fix": "Keep third-party content in the data channel, screen tool output, gate the action path"
  },
  {
    "symptom": "A CLAUDE.md rule is ignored",
    "cause": "CLAUDE.md is context, not enforcement",
    "fix": "Use a deny rule or a PreToolUse hook for anything that must hold"
  },
  {
    "symptom": "A personal setting got committed to the repo",
    "cause": "Wrong scope",
    "fix": "Move it to .claude/settings.local.json or CLAUDE.local.md"
  },
  {
    "symptom": "Claude never calls the right tool",
    "cause": "Vague or overlapping descriptions",
    "fix": "Rewrite the descriptions, reduce the overlap, use tool_choice"
  },
  {
    "symptom": "The same tool is called again and again",
    "cause": "The tool returns a bare error string",
    "fix": "Return an instructive is_error result the model can act on"
  },
  {
    "symptom": "The loop never terminates",
    "cause": "It terminates on matched text",
    "fix": "Terminate on stop_reason. A turn cap is the backstop, not the rule"
  },
  {
    "symptom": "Quality fell after a prompt edit",
    "cause": "No regression eval",
    "fix": "Golden set plus a regression eval, then close the gap the eval exposed"
  },
  {
    "symptom": "Confident tone, wrong facts",
    "cause": "No grounding",
    "fix": "Document blocks with Citations, quote extraction, and a not-found instruction"
  },
  {
    "symptom": "Traffic multiplied under load",
    "cause": "Layered retries: a custom loop on top of the SDK's",
    "fix": "Keep one retry layer"
  },
  {
    "symptom": "The first call with a new schema is slow",
    "cause": "Schema compilation",
    "fix": "Expected. Later calls with the same schema are faster"
  }
];

export const GLOBAL_TRAPS: string[] = [
  "Turn-a-knob distractors, temperature, max_tokens, a bigger or smaller model, are usually wrong unless the stem is about exactly that.",
  "Adding a line to the system prompt is never the security or must-never control. Prompts guide; hooks, permissions and code enforce.",
  "Parallel synchronous requests do not cut per-token cost. Batches does.",
  "CLAUDE.md does not enforce anything. It is context.",
  "Local settings do not beat managed settings. The order is managed, then CLI, then local, then project, then user.",
  "Permission rules across scopes merge, they do not override. Deny wins.",
  "Prefill and budget_tokens on the newest models are rejected with a 400.",
  "Streaming is SSE, not WebSockets.",
  "Fast mode improves output tokens per second, not time-to-first-token.",
  "Cache reads do not cost the same as input. Roughly 0.1x, and they do not count toward ITPM on most models.",
  "Not every change breaks the cache. Only a change in the prefix, before the breakpoint, does.",
  "Do not retry everything. Fix 4xx, retry 429 / 5xx / 529 with backoff, never retry a spend-limit 429.",
  "Structured output guarantees shape, not truth. Validate the semantics yourself.",
  "Built-in tools do not reach your internal APIs.",
  "Skills do not grant access. A Skill teaches how; a tool or an MCP server grants access.",
  "MCP resources are application-controlled. Tools are model-controlled, prompts are user-controlled.",
  "Indirect injection does not only come from users. It comes from third-party content, including tool results.",
  "An API key in frontend code is not safe because it is obfuscated. Keys live on a server, behind a proxy.",
  "A bigger, more instruction-following model does not resist injection better. The guide says it can be more susceptible.",
  "Batches do not stream. Results arrive as a file, in any order, keyed by custom_id.",
  "Exit code 1 from a hook does not block a tool call. It is a non-blocking error. Use a deny decision, or exit 2.",
  "PostToolUse cannot stop anything. The call already happened.",
  "Subagents do not save tokens. They keep the main context clean and cost more in total.",
  "An LLM judge scoring 9 out of 10 is not evidence until it has been calibrated against human labels on held-out cases.",
  "A nested CLAUDE.md does not load at session start. It loads when the work touches that folder.",
  "allowed_tools does not restrict anything. It only auto-approves. Only disallowed_tools, a subagent tools list, or a PreToolUse hook restricts.",
  "A hook that crashes or times out does not block by default. The tool call goes ahead unless the matcher sets onFailure: \"block\".",
  "Hosted Managed Agents is neither ZDR nor HIPAA eligible, and a self-hosted sandbox does not fix either. ZDR needs full self-hosting.",
  "There are seven stop reasons, not five. model_context_window_exceeded means truncated, and stop_details is present only on a refusal.",
  "error_max_turns is not a model failure and not a shorter valid answer. It is a limit hit, and there is no result field.",
  "A tool_choice of any forces some tool, not a specific one, and Opus 5.5, Sonnet 5.5, Fable 5.1 and Mythos 5.1 reject forced choice with a 400.",
  "A prefix below the model's minimum cacheable length is not an error. It is silently not cached.",
  "Compiled schemas for structured outputs and strict tool use are cached up to 24 hours without PHI protection. Keep PHI in messages, never in a schema."
];

export const ELIMINATION: string[] = [
  "Find the constraint words in the stem: cost, latency, reuse, must-never, untrusted, audit, compliance, volume.",
  "Strike every option whose enforcement is only a prompt instruction.",
  "Strike every knob-turn, temperature, max_tokens, model size, unless the stem is about exactly that.",
  "Strike options that add complexity the stem never asked for.",
  "Between the two survivors, pick the one that fixes the root cause with the purpose-built mechanism.",
  "Read how many answers the item asks for. v1.1 items state it, and the ask sits at the end of a long scenario stem."
];
