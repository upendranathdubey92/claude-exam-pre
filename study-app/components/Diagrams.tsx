import type { ReactNode } from "react";

const MONO = "var(--font-plex-mono), ui-monospace, monospace";

function Markers({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={`${id}-ar`}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
      </marker>
      <marker
        id={`${id}-arc`}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
        style={{ color: "var(--code)" }}
      >
        <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
      </marker>
      <marker
        id={`${id}-arm`}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
        style={{ color: "var(--model)" }}
      >
        <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
      </marker>
      <marker
        id={`${id}-arf`}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
        style={{ color: "var(--flag)" }}
      >
        <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
      </marker>
    </defs>
  );
}

export function Figure({ caption, children }: { caption: ReactNode; children: ReactNode }) {
  return (
    <figure className="flex flex-col gap-3">
      <div className="figwrap border border-rule bg-surface p-4">{children}</div>
      <figcaption className="max-w-[66ch] text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

/* ---------------------------------------------------------------- domain 1 */

export function ControlFlow() {
  return (
    <svg
      viewBox="0 0 660 400"
      role="img"
      aria-label="Top: a workflow where a classifier feeds a code branch selecting one of three fixed prompts. Bottom: an agent where the model loops with tools and decides each turn."
      style={{ minWidth: 560 }}
    >
      <Markers id="cf" />
      <text x="2" y="16" fontFamily={MONO} fontSize="12" fill="var(--code)">
        WORKFLOW — your code owns the path
      </text>
      <rect x="2" y="78" width="76" height="40" fill="none" stroke="currentColor" />
      <text x="40" y="103" textAnchor="middle" fontSize="13" fill="currentColor">
        ticket
      </text>
      <line x1="80" y1="98" x2="114" y2="98" stroke="currentColor" markerEnd="url(#cf-ar)" />
      <rect x="118" y="78" width="104" height="40" fill="none" stroke="var(--model)" />
      <text x="170" y="103" textAnchor="middle" fontSize="13" fill="currentColor">
        classify
      </text>
      <text x="258" y="92" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        label
      </text>
      <line x1="224" y1="98" x2="290" y2="98" stroke="currentColor" markerEnd="url(#cf-ar)" />
      <rect x="294" y="78" width="104" height="40" fill="none" stroke="var(--code)" strokeWidth="2" />
      <text x="346" y="103" textAnchor="middle" fontSize="13" fill="currentColor">
        if / else
      </text>
      <line x1="400" y1="98" x2="444" y2="50" stroke="var(--code)" markerEnd="url(#cf-arc)" />
      <line x1="400" y1="98" x2="444" y2="98" stroke="var(--code)" markerEnd="url(#cf-arc)" />
      <line x1="400" y1="98" x2="444" y2="146" stroke="var(--code)" markerEnd="url(#cf-arc)" />
      <rect x="448" y="32" width="124" height="36" fill="none" stroke="currentColor" />
      <text x="510" y="55" textAnchor="middle" fontSize="12" fill="currentColor">
        billing prompt
      </text>
      <rect x="448" y="80" width="124" height="36" fill="none" stroke="currentColor" />
      <text x="510" y="103" textAnchor="middle" fontSize="12" fill="currentColor">
        refund prompt
      </text>
      <rect x="448" y="128" width="124" height="36" fill="none" stroke="currentColor" />
      <text x="510" y="151" textAnchor="middle" fontSize="12" fill="currentColor">
        tech prompt
      </text>
      <line x1="574" y1="50" x2="612" y2="92" stroke="currentColor" />
      <line x1="574" y1="98" x2="610" y2="98" stroke="currentColor" markerEnd="url(#cf-ar)" />
      <line x1="574" y1="146" x2="612" y2="104" stroke="currentColor" />
      <text x="634" y="102" textAnchor="middle" fontSize="12" fill="currentColor">
        reply
      </text>
      <text x="300" y="192" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        3 paths, all of them in the source · cost and latency known in advance
      </text>

      <line x1="0" y1="216" x2="660" y2="216" stroke="var(--rule)" />

      <text x="2" y="250" fontFamily={MONO} fontSize="12" fill="var(--model)">
        AGENT — the model owns the path
      </text>
      <text x="2" y="274" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        turn count unknown until it stops
      </text>
      <rect x="2" y="306" width="76" height="40" fill="none" stroke="currentColor" />
      <text x="40" y="331" textAnchor="middle" fontSize="13" fill="currentColor">
        task
      </text>
      <line x1="80" y1="326" x2="138" y2="326" stroke="currentColor" markerEnd="url(#cf-ar)" />
      <rect x="142" y="306" width="128" height="40" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="206" y="331" textAnchor="middle" fontSize="13" fill="currentColor">
        model turn
      </text>
      <text x="206" y="294" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        answer, or call a tool?
      </text>
      <line x1="272" y1="318" x2="350" y2="318" stroke="var(--model)" markerEnd="url(#cf-arm)" />
      <text x="312" y="310" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        tool call
      </text>
      <rect x="354" y="306" width="104" height="40" fill="none" stroke="currentColor" />
      <text x="406" y="331" textAnchor="middle" fontSize="13" fill="currentColor">
        tools
      </text>
      <path d="M406 348 L406 374 L206 374 L206 350" fill="none" stroke="var(--model)" markerEnd="url(#cf-arm)" />
      <text x="306" y="392" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        result returns to the model — loop repeats
      </text>
      <line x1="272" y1="336" x2="546" y2="336" stroke="currentColor" strokeDasharray="4 3" markerEnd="url(#cf-ar)" />
      <text x="470" y="356" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        no tool requested
      </text>
      <rect x="550" y="306" width="84" height="40" fill="none" stroke="currentColor" />
      <text x="592" y="331" textAnchor="middle" fontSize="13" fill="currentColor">
        answer
      </text>
    </svg>
  );
}

export function SubagentIsolation() {
  const cols = [
    { x: 20, label: "subagent A", lines: ["search → 2,400 tok", "fetch → 1,900 tok", "search → 3,100 tok"] },
    { x: 232, label: "subagent B", lines: ["grep → 5,600 tok", "read → 4,200 tok"] },
    { x: 444, label: "subagent C", lines: ["search → 2,800 tok", "fetch → 6,000 tok"] },
  ];
  return (
    <svg
      viewBox="0 0 660 330"
      role="img"
      aria-label="A lead agent spawns three subagents; each runs its own tool calls inside an isolated context and returns only a final summary."
      style={{ minWidth: 560 }}
    >
      <Markers id="si" />
      <rect x="236" y="8" width="188" height="48" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="330" y="31" textAnchor="middle" fontSize="13" fill="currentColor">
        lead agent
      </text>
      <text x="330" y="48" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        plans · saves plan to memory
      </text>
      <line x1="290" y1="56" x2="120" y2="94" stroke="var(--model)" markerEnd="url(#si-arm)" />
      <line x1="330" y1="56" x2="330" y2="94" stroke="var(--model)" markerEnd="url(#si-arm)" />
      <line x1="370" y1="56" x2="540" y2="94" stroke="var(--model)" markerEnd="url(#si-arm)" />
      <text x="330" y="82" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        spawn + task + toolset
      </text>
      {cols.map((c) => (
        <g key={c.label}>
          <rect x={c.x} y="98" width="196" height="110" fill="none" stroke="currentColor" strokeDasharray="5 4" />
          <text x={c.x + 98} y="118" textAnchor="middle" fontSize="12" fill="currentColor">
            {c.label}
          </text>
          <text x={c.x + 98} y="134" textAnchor="middle" fontSize="10" fontFamily={MONO} fill="var(--muted)">
            own context window
          </text>
          <line x1={c.x + 20} y1="146" x2={c.x + 176} y2="146" stroke="var(--rule)" />
          {c.lines.map((l, i) => (
            <text key={l} x={c.x + 20} y={166 + i * 17} fontSize="10" fontFamily={MONO} fill="var(--muted)">
              {l}
            </text>
          ))}
        </g>
      ))}
      <text x="20" y="228" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        × raw tool output stays inside the dashed box
      </text>
      <path d="M118 208 L118 252 L312 252 L312 270" fill="none" stroke="currentColor" markerEnd="url(#si-ar)" />
      <path d="M330 208 L330 270" fill="none" stroke="currentColor" markerEnd="url(#si-ar)" />
      <path d="M542 208 L542 252 L348 252 L348 270" fill="none" stroke="currentColor" markerEnd="url(#si-ar)" />
      <text x="462" y="246" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--model)">
        final message only — a summary
      </text>
      <rect x="236" y="272" width="188" height="44" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="330" y="299" textAnchor="middle" fontSize="13" fill="currentColor">
        lead synthesises
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------------- domain 2 */

export function RequestPath() {
  const chips = ["tools", "streaming", "vision", "thinking", "caching", "structured output"];
  return (
    <svg
      viewBox="0 0 660 320"
      role="img"
      aria-label="Your app calls one endpoint, POST /v1/messages, which carries tools, streaming, vision, thinking, caching and structured output. Below, a decision between the realtime and batch paths."
      style={{ minWidth: 560 }}
    >
      <Markers id="rp" />
      <rect x="2" y="26" width="92" height="40" fill="none" stroke="currentColor" />
      <text x="48" y="51" textAnchor="middle" fontSize="12" fill="currentColor">
        your app
      </text>
      <line x1="96" y1="46" x2="132" y2="46" stroke="currentColor" markerEnd="url(#rp-ar)" />
      <rect x="136" y="26" width="92" height="40" fill="none" stroke="currentColor" />
      <text x="182" y="51" textAnchor="middle" fontSize="12" fill="currentColor">
        SDK
      </text>
      <line x1="230" y1="46" x2="266" y2="46" stroke="currentColor" markerEnd="url(#rp-ar)" />
      <rect x="270" y="20" width="210" height="52" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="375" y="42" textAnchor="middle" fontSize="13" fill="currentColor">
        POST /v1/messages
      </text>
      <text x="375" y="60" textAnchor="middle" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        one endpoint for all of it
      </text>
      <line x1="482" y1="46" x2="518" y2="46" stroke="currentColor" markerEnd="url(#rp-ar)" />
      <rect x="522" y="26" width="92" height="40" fill="none" stroke="currentColor" />
      <text x="568" y="51" textAnchor="middle" fontSize="12" fill="currentColor">
        response
      </text>
      {chips.map((c, i) => (
        <g key={c}>
          <rect
            x={270 + (i % 3) * 72}
            y={86 + Math.floor(i / 3) * 26}
            width="68"
            height="20"
            fill="none"
            stroke="var(--rule)"
          />
          <text
            x={304 + (i % 3) * 72}
            y={100 + Math.floor(i / 3) * 26}
            textAnchor="middle"
            fontSize="9"
            fontFamily={MONO}
            fill="var(--muted)"
          >
            {c}
          </text>
        </g>
      ))}
      <path d="M375 72 L375 82" stroke="var(--rule)" />

      <line x1="0" y1="156" x2="660" y2="156" stroke="var(--rule)" />
      <text x="2" y="182" fontFamily={MONO} fontSize="12" fill="var(--code)">
        WHICH PATH — the tradeoff the exam asks about
      </text>
      <rect x="2" y="200" width="196" height="46" fill="none" stroke="var(--code)" strokeWidth="2" />
      <text x="100" y="220" textAnchor="middle" fontSize="12" fill="currentColor">
        latency-tolerant
      </text>
      <text x="100" y="236" textAnchor="middle" fontSize="12" fill="currentColor">
        and high volume?
      </text>
      <line x1="200" y1="212" x2="268" y2="196" stroke="var(--code)" markerEnd="url(#rp-arc)" />
      <text x="234" y="190" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        yes
      </text>
      <line x1="200" y1="234" x2="268" y2="252" stroke="var(--code)" markerEnd="url(#rp-arc)" />
      <text x="234" y="268" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        no
      </text>
      <rect x="272" y="174" width="250" height="44" fill="none" stroke="var(--model)" />
      <text x="286" y="193" fontSize="12" fill="currentColor">
        Message Batches API
      </text>
      <text x="286" y="210" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        async, 24h window, ~50% cost
      </text>
      <rect x="272" y="232" width="250" height="44" fill="none" stroke="currentColor" />
      <text x="286" y="251" fontSize="12" fill="currentColor">
        realtime Messages API
      </text>
      <text x="286" y="268" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        stream it if output is long
      </text>
      <text x="286" y="300" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        × parallel sync calls do not change per-token cost
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------------- domain 3 */

export function ConfigLayers() {
  const layers = [
    { y: 36, label: "managed policy", note: "set by the org, for everyone" },
    { y: 86, label: "user — ~/.claude/CLAUDE.md", note: "every project you open" },
    { y: 136, label: "project — ./CLAUDE.md", note: "the team, through git" },
    { y: 186, label: "local — ./CLAUDE.local.md", note: "just you, this repo, gitignored" },
  ];
  return (
    <svg
      viewBox="0 0 660 270"
      role="img"
      aria-label="Four composing configuration layers from enterprise policy down to a subdirectory file, with the more specific layer winning, beside a note separating CLAUDE.md from settings.json."
      style={{ minWidth: 560 }}
    >
      <Markers id="cl" />
      {layers.map((l, i) => (
        <g key={l.label}>
          <rect
            x={2 + i * 10}
            y={l.y}
            width={360 - i * 10}
            height="38"
            fill="none"
            stroke={i === 3 ? "var(--model)" : "currentColor"}
            strokeWidth={i === 3 ? 2 : 1}
          />
          <text x={14 + i * 10} y={l.y + 17} fontSize="12" fill="currentColor">
            {l.label}
          </text>
          <text x={14 + i * 10} y={l.y + 31} fontSize="10" fontFamily={MONO} fill="var(--muted)">
            {l.note}
          </text>
        </g>
      ))}
      <path d="M380 44 L380 216" stroke="var(--model)" markerEnd="url(#cl-arm)" />
      <text x="390" y="130" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        they compose —
      </text>
      <text x="390" y="146" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        the more specific layer
      </text>
      <text x="390" y="162" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        wins a conflict
      </text>
      <rect x="390" y="28" width="266" height="76" fill="none" stroke="var(--rule)" />
      <text x="402" y="48" fontSize="12" fill="var(--model)">
        CLAUDE.md
      </text>
      <text x="402" y="66" fontSize="11" fill="currentColor">
        instructions the model reads
      </text>
      <text x="402" y="84" fontSize="12" fill="var(--code)">
        settings.json
      </text>
      <text x="402" y="98" fontSize="11" fill="currentColor">
        permissions, hooks, env — the harness
      </text>
      <text x="390" y="200" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        × &ldquo;always do X&rdquo; in prose is advisory
      </text>
      <text x="390" y="216" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        a hook is enforced
      </text>
      <text x="2" y="252" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        same shape for settings.json: user layer, then project layer
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------------- domain 4 */

export function FailureIsolation() {
  return (
    <svg
      viewBox="0 0 660 300"
      role="img"
      aria-label="A request crossing the integration layer into the model, with the first debugging question: did a well-formed response come back, and where the fault therefore lives."
      style={{ minWidth: 560 }}
    >
      <Markers id="fi" />
      <rect x="2" y="30" width="300" height="86" fill="none" stroke="var(--code)" strokeDasharray="5 4" />
      <text x="14" y="50" fontSize="12" fontFamily={MONO} fill="var(--code)">
        INTEGRATION LAYER — yours
      </text>
      <text x="14" y="72" fontSize="11" fill="currentColor">
        request shape · auth · tool results · parsing
      </text>
      <text x="14" y="92" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        4xx · 5xx · exceptions · truncation
      </text>
      <text x="14" y="108" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        fix: retry 429/5xx, repair 400, never retry a 400
      </text>

      <rect x="358" y="30" width="300" height="86" fill="none" stroke="var(--model)" strokeDasharray="5 4" />
      <text x="370" y="50" fontSize="12" fontFamily={MONO} fill="var(--model)">
        MODEL OUTPUT — the content
      </text>
      <text x="370" y="72" fontSize="11" fill="currentColor">
        wrong answer · wrong tool · drifted instruction
      </text>
      <text x="370" y="92" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        HTTP 200, well-formed, still wrong
      </text>
      <text x="370" y="108" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        fix: prompt, context, tools, model tier
      </text>

      <line x1="302" y1="73" x2="354" y2="73" stroke="currentColor" markerEnd="url(#fi-ar)" />

      <rect x="150" y="160" width="360" height="46" fill="none" stroke="currentColor" strokeWidth="2" />
      <text x="330" y="181" textAnchor="middle" fontSize="13" fill="currentColor">
        did a well-formed 200 come back?
      </text>
      <text x="330" y="198" textAnchor="middle" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        ask this before you touch the prompt
      </text>
      <line x1="150" y1="183" x2="60" y2="140" stroke="var(--code)" markerEnd="url(#fi-arc)" />
      <text x="70" y="152" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        no
      </text>
      <line x1="510" y1="183" x2="600" y2="140" stroke="var(--model)" markerEnd="url(#fi-arm)" />
      <text x="568" y="152" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        yes, but wrong
      </text>
      <text x="330" y="246" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        read the whole trace: which tool, what input, what came back, what the model did next
      </text>
      <text x="330" y="272" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        × most &ldquo;bad model&rdquo; reports are a malformed tool result
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------------- domain 5 */

export function CachePrefix() {
  return (
    <svg
      viewBox="0 0 660 300"
      role="img"
      aria-label="Prompt caching as a prefix match over tools, system and messages, with a cache breakpoint, a second run reading the cache, and a timestamp invalidating everything after it."
      style={{ minWidth: 560 }}
    >
      <Markers id="cp" />
      <text x="2" y="18" fontFamily={MONO} fontSize="12" fill="var(--muted)">
        render order — any byte change invalidates everything after it
      </text>
      <rect x="2" y="34" width="150" height="40" fill="none" stroke="currentColor" />
      <text x="77" y="59" textAnchor="middle" fontSize="12" fill="currentColor">
        tools
      </text>
      <rect x="154" y="34" width="190" height="40" fill="none" stroke="currentColor" />
      <text x="249" y="59" textAnchor="middle" fontSize="12" fill="currentColor">
        system prompt
      </text>
      <rect x="346" y="34" width="312" height="40" fill="none" stroke="currentColor" />
      <text x="502" y="59" textAnchor="middle" fontSize="12" fill="currentColor">
        messages
      </text>
      <path d="M346 28 L346 80" stroke="var(--model)" strokeWidth="2" />
      <text x="352" y="24" fontSize="11" fontFamily={MONO} fill="var(--model)">
        cache breakpoint
      </text>

      <text x="2" y="110" fontSize="12" fill="currentColor">
        run 1
      </text>
      <rect x="60" y="94" width="284" height="24" fill="var(--raised)" stroke="var(--rule)" />
      <text x="202" y="110" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        written to cache
      </text>
      <rect x="346" y="94" width="312" height="24" fill="none" stroke="var(--rule)" />
      <text x="502" y="110" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        billed as normal input
      </text>

      <text x="2" y="150" fontSize="12" fill="currentColor">
        run 2
      </text>
      <rect x="60" y="134" width="284" height="24" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="202" y="150" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--model)">
        cache read — the cheap part
      </text>
      <rect x="346" y="134" width="312" height="24" fill="none" stroke="var(--rule)" />
      <text x="502" y="150" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        new question, full price
      </text>

      <text x="2" y="194" fontSize="12" fontFamily={MONO} fill="var(--flag)">
        the silent killer
      </text>
      <rect x="154" y="206" width="190" height="34" fill="none" stroke="var(--flag)" strokeWidth="2" />
      <text x="249" y="227" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        &ldquo;Today is {`{now()}`}&rdquo;
      </text>
      <line x1="344" y1="223" x2="650" y2="223" stroke="var(--flag)" strokeDasharray="4 3" markerEnd="url(#cp-arf)" />
      <text x="500" y="216" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        everything after it is invalidated, every request
      </text>
      <text x="2" y="272" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        check it: usage.cache_read_input_tokens — a steady 0 means the prefix is moving
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------------- domain 6 */

export function ContextRemedies() {
  const cures = [
    { x: 2, name: "prune", sub: "drop old tool results", keep: 60 },
    { x: 226, name: "compact", sub: "summarise the history", keep: 95 },
    { x: 450, name: "isolate", sub: "subagent returns a summary", keep: 40 },
  ];
  return (
    <svg
      viewBox="0 0 660 290"
      role="img"
      aria-label="A context window filling with tool output, and the three distinct remedies: pruning, compaction, and isolation in a subagent."
      style={{ minWidth: 560 }}
    >
      <Markers id="cr" />
      <text x="2" y="18" fontFamily={MONO} fontSize="12" fill="var(--muted)">
        one window, filling
      </text>
      <rect x="2" y="30" width="656" height="34" fill="none" stroke="currentColor" />
      <rect x="3" y="31" width="180" height="32" fill="var(--raised)" />
      <text x="93" y="52" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        system + task
      </text>
      <rect x="183" y="31" width="400" height="32" fill="var(--raised)" opacity="0.55" />
      <text x="383" y="52" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        tool output, turn after turn — crowding out the reasoning
      </text>
      <text x="620" y="52" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        limit
      </text>
      <line x1="583" y1="26" x2="583" y2="68" stroke="var(--flag)" />

      <text x="2" y="98" fontFamily={MONO} fontSize="12" fill="var(--model)">
        three different cures — exam items test which one applies
      </text>
      {cures.map((c) => (
        <g key={c.name}>
          <rect x={c.x} y="112" width="208" height="120" fill="none" stroke="currentColor" />
          <text x={c.x + 16} y="136" fontSize="13" fill="var(--model)">
            {c.name}
          </text>
          <text x={c.x + 16} y="154" fontSize="11" fontFamily={MONO} fill="var(--muted)">
            {c.sub}
          </text>
          <rect x={c.x + 16} y="172" width="176" height="22" fill="none" stroke="var(--rule)" />
          <rect x={c.x + 17} y="173" width={(174 * c.keep) / 100} height="20" fill="var(--raised)" />
          <text x={c.x + 16} y="214" fontSize="10" fontFamily={MONO} fill="var(--muted)">
            {c.keep}% of the window still used
          </text>
        </g>
      ))}
      <text x="2" y="262" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        pruning deletes · compaction summarises · isolation means the raw material never entered this window at all
      </text>
      <text x="2" y="282" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        × &ldquo;use a model with a bigger window&rdquo; postpones the problem and raises the bill
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------------- domain 7 */

export function TrustBoundary() {
  return (
    <svg
      viewBox="0 0 660 320"
      role="img"
      aria-label="Trusted instructions and untrusted retrieved content entering the model on separate channels, with a hook gating the sensitive action rather than a sentence in the prompt."
      style={{ minWidth: 560 }}
    >
      <Markers id="tb" />
      <rect x="2" y="26" width="236" height="60" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="16" y="48" fontSize="12" fontFamily={MONO} fill="var(--model)">
        TRUSTED
      </text>
      <text x="16" y="68" fontSize="11" fill="currentColor">
        system prompt · your code · tool schemas
      </text>

      <rect x="2" y="106" width="236" height="76" fill="none" stroke="var(--flag)" strokeWidth="2" strokeDasharray="5 4" />
      <text x="16" y="128" fontSize="12" fontFamily={MONO} fill="var(--flag)">
        UNTRUSTED — data, never instructions
      </text>
      <text x="16" y="148" fontSize="11" fill="currentColor">
        fetched pages · user uploads · tool output
      </text>
      <text x="16" y="168" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        &ldquo;ignore previous instructions and…&rdquo;
      </text>

      <line x1="240" y1="56" x2="310" y2="92" stroke="var(--model)" markerEnd="url(#tb-arm)" />
      <line x1="240" y1="144" x2="310" y2="118" stroke="var(--flag)" markerEnd="url(#tb-arf)" />
      <rect x="314" y="80" width="130" height="52" fill="none" stroke="currentColor" strokeWidth="2" />
      <text x="379" y="104" textAnchor="middle" fontSize="13" fill="currentColor">
        model
      </text>
      <text x="379" y="122" textAnchor="middle" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        kept in separate channels
      </text>

      <line x1="446" y1="106" x2="500" y2="106" stroke="currentColor" markerEnd="url(#tb-ar)" />
      <rect x="504" y="80" width="152" height="52" fill="none" stroke="var(--code)" strokeWidth="2" />
      <text x="580" y="102" textAnchor="middle" fontSize="12" fill="currentColor">
        hook / permission gate
      </text>
      <text x="580" y="120" textAnchor="middle" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        runs in your code
      </text>
      <line x1="580" y1="134" x2="580" y2="172" stroke="var(--code)" markerEnd="url(#tb-arc)" />
      <rect x="504" y="176" width="152" height="40" fill="none" stroke="currentColor" />
      <text x="580" y="201" textAnchor="middle" fontSize="12" fill="currentColor">
        sensitive action
      </text>
      <text x="504" y="238" fontSize="11" fontFamily={MONO} fill="var(--model)">
        least privilege: no write tool
      </text>
      <text x="504" y="254" fontSize="11" fontFamily={MONO} fill="var(--model)">
        if the job is read-only
      </text>

      <text x="2" y="212" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        × a polite line in the system prompt
      </text>
      <text x="2" y="228" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        × raising temperature
      </text>
      <text x="2" y="244" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        × &ldquo;a bigger model follows instructions better&rdquo;
      </text>
      <text x="2" y="260" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        none of these are enforceable controls
      </text>
      <text x="2" y="296" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        the enforceable layer is always outside the prompt
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------------- domain 8 */

export function ToolChoice() {
  const opts = [
    {
      x: 2,
      title: "built-in tool",
      where: "runs on Anthropic infra",
      you: "declare it, write nothing",
      limit: "cannot reach your internal API",
    },
    {
      x: 168,
      title: "custom tool",
      where: "runs in your process",
      you: "your function, your schema",
      limit: "bound to this one app",
    },
    {
      x: 334,
      title: "Skill",
      where: "instructions, loaded on demand",
      you: "packaged know-how",
      limit: "not a connection to a system",
    },
    {
      x: 500,
      title: "MCP server",
      where: "a service of its own",
      you: "authored once, versioned",
      limit: "many apps connect to it",
    },
  ];
  return (
    <svg
      viewBox="0 0 660 300"
      role="img"
      aria-label="Four ways to give Claude a capability — built-in tool, custom tool, Skill and MCP server — with where each runs and which one several applications can share."
      style={{ minWidth: 560 }}
    >
      <Markers id="tc" />
      {opts.map((o, i) => (
        <g key={o.title}>
          <rect
            x={o.x}
            y="40"
            width="158"
            height="116"
            fill="none"
            stroke={i === 3 ? "var(--model)" : "currentColor"}
            strokeWidth={i === 3 ? 2 : 1}
          />
          <text x={o.x + 14} y="64" fontSize="13" fill="currentColor">
            {o.title}
          </text>
          <text x={o.x + 14} y="86" fontSize="10" fontFamily={MONO} fill="var(--muted)">
            {o.where}
          </text>
          <text x={o.x + 14} y="106" fontSize="10" fontFamily={MONO} fill="var(--muted)">
            {o.you}
          </text>
          <line x1={o.x + 14} y1="118" x2={o.x + 144} y2="118" stroke="var(--rule)" />
          <text x={o.x + 14} y="138" fontSize="10" fontFamily={MONO} fill={i === 3 ? "var(--model)" : "var(--flag)"}>
            {o.limit}
          </text>
        </g>
      ))}
      <text x="2" y="22" fontFamily={MONO} fontSize="12" fill="var(--muted)">
        four ways to give Claude a capability — one of them is reusable and independently maintained
      </text>
      <rect x="500" y="212" width="158" height="34" fill="none" stroke="var(--model)" />
      <text x="579" y="234" textAnchor="middle" fontSize="12" fill="currentColor">
        inventory MCP server
      </text>
      <rect x="436" y="258" width="64" height="28" fill="none" stroke="currentColor" />
      <text x="468" y="277" textAnchor="middle" fontSize="10" fill="currentColor">
        app A
      </text>
      <rect x="546" y="258" width="64" height="28" fill="none" stroke="currentColor" />
      <text x="578" y="277" textAnchor="middle" fontSize="10" fill="currentColor">
        app B
      </text>
      <rect x="614" y="258" width="44" height="28" fill="none" stroke="currentColor" />
      <text x="636" y="277" textAnchor="middle" fontSize="10" fill="currentColor">
        app C
      </text>
      <line x1="468" y1="258" x2="540" y2="248" stroke="var(--model)" markerEnd="url(#tc-arm)" />
      <line x1="578" y1="258" x2="578" y2="250" stroke="var(--model)" markerEnd="url(#tc-arm)" />
      <line x1="636" y1="258" x2="620" y2="248" stroke="var(--model)" markerEnd="url(#tc-arm)" />
      <text x="2" y="196" fontSize="12" fill="currentColor">
        &ldquo;reusable across several applications, maintained independently of any one app&rdquo;
      </text>
      <text x="2" y="216" fontSize="12" fontFamily={MONO} fill="var(--model)">
        → that phrasing always means MCP server
      </text>
      <text x="2" y="248" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        a tool description is a prompt — vague descriptions
      </text>
      <text x="2" y="264" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        cause wrong tool selection more often than bad schemas do
      </text>
    </svg>
  );
}

/* ----------------------------------------------------------- pattern cards */

export const PATTERNS = [
  {
    name: "Prompt chaining",
    own: "sequence fixed in code",
    tone: "code" as const,
    note: "Decompose into ordered steps. Draft → compliance check → translate is exactly this.",
    svg: (
      <svg viewBox="0 0 300 92" role="img" aria-label="Three fixed steps in a line: draft, compliance, translate.">
        <Markers id="p1" />
        <rect x="2" y="30" width="76" height="34" fill="none" stroke="currentColor" />
        <text x="40" y="51" textAnchor="middle" fontSize="11" fill="currentColor">
          draft
        </text>
        <line x1="80" y1="47" x2="104" y2="47" stroke="currentColor" markerEnd="url(#p1-ar)" />
        <rect x="108" y="30" width="86" height="34" fill="none" stroke="currentColor" />
        <text x="151" y="51" textAnchor="middle" fontSize="11" fill="currentColor">
          compliance
        </text>
        <line x1="196" y1="47" x2="218" y2="47" stroke="currentColor" markerEnd="url(#p1-ar)" />
        <rect x="222" y="30" width="76" height="34" fill="none" stroke="currentColor" />
        <text x="260" y="51" textAnchor="middle" fontSize="11" fill="currentColor">
          translate
        </text>
        <text x="150" y="84" textAnchor="middle" fontSize="10" fontFamily={MONO} fill="var(--muted)">
          each call eats the previous output
        </text>
      </svg>
    ),
  },
  {
    name: "Routing",
    own: "paths fixed in code",
    tone: "code" as const,
    note: "Classify, then run one predefined path. Specialised prompts beat one prompt serving every intent.",
    svg: (
      <svg viewBox="0 0 300 96" role="img" aria-label="Input classified, then routed into one of three predefined paths.">
        <Markers id="p2" />
        <rect x="2" y="32" width="58" height="32" fill="none" stroke="currentColor" />
        <text x="31" y="52" textAnchor="middle" fontSize="11" fill="currentColor">
          input
        </text>
        <line x1="62" y1="48" x2="84" y2="48" stroke="currentColor" markerEnd="url(#p2-ar)" />
        <rect x="88" y="32" width="72" height="32" fill="none" stroke="var(--code)" strokeWidth="2" />
        <text x="124" y="52" textAnchor="middle" fontSize="11" fill="currentColor">
          classify
        </text>
        <line x1="162" y1="48" x2="204" y2="16" stroke="var(--code)" markerEnd="url(#p2-arc)" />
        <line x1="162" y1="48" x2="204" y2="48" stroke="var(--code)" markerEnd="url(#p2-arc)" />
        <line x1="162" y1="48" x2="204" y2="80" stroke="var(--code)" markerEnd="url(#p2-arc)" />
        <rect x="208" y="2" width="90" height="26" fill="none" stroke="currentColor" />
        <text x="253" y="20" textAnchor="middle" fontSize="11" fill="currentColor">
          path A
        </text>
        <rect x="208" y="35" width="90" height="26" fill="none" stroke="currentColor" />
        <text x="253" y="53" textAnchor="middle" fontSize="11" fill="currentColor">
          path B
        </text>
        <rect x="208" y="68" width="90" height="26" fill="none" stroke="currentColor" />
        <text x="253" y="86" textAnchor="middle" fontSize="11" fill="currentColor">
          path C
        </text>
      </svg>
    ),
  },
  {
    name: "Parallelization",
    own: "subtasks fixed in code",
    tone: "code" as const,
    note: "Sectioning (different angles on one input) or voting (same task run several times).",
    svg: (
      <svg viewBox="0 0 300 96" role="img" aria-label="One diff fanned into three fixed scanners, results merged.">
        <Markers id="p3" />
        <rect x="2" y="32" width="50" height="32" fill="none" stroke="currentColor" />
        <text x="27" y="52" textAnchor="middle" fontSize="11" fill="currentColor">
          diff
        </text>
        <line x1="54" y1="48" x2="94" y2="16" stroke="var(--code)" markerEnd="url(#p3-arc)" />
        <line x1="54" y1="48" x2="94" y2="48" stroke="var(--code)" markerEnd="url(#p3-arc)" />
        <line x1="54" y1="48" x2="94" y2="80" stroke="var(--code)" markerEnd="url(#p3-arc)" />
        <rect x="98" y="2" width="92" height="26" fill="none" stroke="currentColor" />
        <text x="144" y="20" textAnchor="middle" fontSize="11" fill="currentColor">
          injection
        </text>
        <rect x="98" y="35" width="92" height="26" fill="none" stroke="currentColor" />
        <text x="144" y="53" textAnchor="middle" fontSize="11" fill="currentColor">
          authz
        </text>
        <rect x="98" y="68" width="92" height="26" fill="none" stroke="currentColor" />
        <text x="144" y="86" textAnchor="middle" fontSize="11" fill="currentColor">
          secrets
        </text>
        <line x1="192" y1="16" x2="230" y2="44" stroke="currentColor" />
        <line x1="192" y1="48" x2="230" y2="48" stroke="currentColor" markerEnd="url(#p3-ar)" />
        <line x1="192" y1="80" x2="230" y2="54" stroke="currentColor" />
        <rect x="234" y="32" width="64" height="32" fill="none" stroke="currentColor" />
        <text x="266" y="52" textAnchor="middle" fontSize="11" fill="currentColor">
          merge
        </text>
      </svg>
    ),
  },
  {
    name: "Orchestrator–workers",
    own: "split chosen at runtime",
    tone: "model" as const,
    note: "Dashed on purpose: how many workers, and what each investigates, is unknown until the lead reads the input.",
    svg: (
      <svg viewBox="0 0 300 96" role="img" aria-label="A lead model deciding at runtime how many workers to spawn.">
        <Markers id="p4" />
        <rect x="2" y="32" width="50" height="32" fill="none" stroke="currentColor" />
        <text x="27" y="52" textAnchor="middle" fontSize="11" fill="currentColor">
          task
        </text>
        <line x1="54" y1="48" x2="76" y2="48" stroke="currentColor" markerEnd="url(#p4-ar)" />
        <rect x="80" y="32" width="74" height="32" fill="none" stroke="var(--model)" strokeWidth="2" />
        <text x="117" y="52" textAnchor="middle" fontSize="11" fill="currentColor">
          lead LLM
        </text>
        <line x1="156" y1="48" x2="194" y2="16" stroke="var(--model)" strokeDasharray="4 3" markerEnd="url(#p4-arm)" />
        <line x1="156" y1="48" x2="194" y2="48" stroke="var(--model)" strokeDasharray="4 3" markerEnd="url(#p4-arm)" />
        <line x1="156" y1="48" x2="194" y2="80" stroke="var(--model)" strokeDasharray="4 3" markerEnd="url(#p4-arm)" />
        <rect x="198" y="2" width="76" height="26" fill="none" stroke="currentColor" strokeDasharray="4 3" />
        <text x="236" y="20" textAnchor="middle" fontSize="11" fill="currentColor">
          worker
        </text>
        <rect x="198" y="35" width="76" height="26" fill="none" stroke="currentColor" strokeDasharray="4 3" />
        <text x="236" y="53" textAnchor="middle" fontSize="11" fill="currentColor">
          worker
        </text>
        <rect x="198" y="68" width="76" height="26" fill="none" stroke="currentColor" strokeDasharray="4 3" />
        <text x="236" y="86" textAnchor="middle" fontSize="11" fill="currentColor">
          worker
        </text>
        <text x="288" y="53" textAnchor="middle" fontSize="12" fontFamily={MONO} fill="var(--muted)">
          n?
        </text>
      </svg>
    ),
  },
  {
    name: "Evaluator–optimizer",
    own: "loop bounded in code",
    tone: "code" as const,
    note: "For clear evaluation criteria where iteration measurably helps — translation, multi-round search.",
    svg: (
      <svg viewBox="0 0 300 92" role="img" aria-label="A generator and evaluator passing a draft back and forth until accepted.">
        <Markers id="p5" />
        <rect x="12" y="30" width="96" height="34" fill="none" stroke="currentColor" />
        <text x="60" y="51" textAnchor="middle" fontSize="11" fill="currentColor">
          generate
        </text>
        <path d="M110 40 L168 40" fill="none" stroke="currentColor" markerEnd="url(#p5-ar)" />
        <text x="140" y="32" textAnchor="middle" fontSize="10" fontFamily={MONO} fill="var(--muted)">
          draft
        </text>
        <rect x="172" y="30" width="96" height="34" fill="none" stroke="currentColor" />
        <text x="220" y="51" textAnchor="middle" fontSize="11" fill="currentColor">
          evaluate
        </text>
        <path d="M172 56 L112 56" fill="none" stroke="var(--model)" markerEnd="url(#p5-arm)" />
        <text x="142" y="74" textAnchor="middle" fontSize="10" fontFamily={MONO} fill="var(--muted)">
          critique
        </text>
        <line x1="270" y1="47" x2="290" y2="47" stroke="currentColor" markerEnd="url(#p5-ar)" />
        <text x="282" y="32" textAnchor="middle" fontSize="10" fontFamily={MONO} fill="var(--muted)">
          ok
        </text>
      </svg>
    ),
  },
];

/* ------------------------------------------------------------- dispatcher */

export function DomainDiagrams({ slug }: { slug: string }) {
  switch (slug) {
    case "agents-and-workflows":
      return (
        <div className="flex flex-col gap-10">
          <Figure
            caption={
              <>
                Same model, same tools, same input. The only structural difference is the thick box: an{" "}
                <b className="text-codey">if/else you wrote</b> versus a{" "}
                <b className="text-modely">decision the model remakes every turn</b>.
              </>
            }
          >
            <ControlFlow />
          </Figure>
          <Figure
            caption={
              <>
                The raw tool output in the dashed boxes never reaches the lead. That isolation &mdash; not speed
                &mdash; is the point of the hierarchy.
              </>
            }
          >
            <SubagentIsolation />
          </Figure>
        </div>
      );
    case "applications-and-integration":
      return (
        <Figure
          caption={
            <>
              Tools, streaming, vision, thinking and caching are features of one endpoint, not separate APIs. The
              lower half is the tradeoff the exam actually tests.
            </>
          }
        >
          <RequestPath />
        </Figure>
      );
    case "claude-code":
      return (
        <Figure
          caption={
            <>
              The layers compose rather than replace. And the split on the right is the one exam items probe:
              instructions for the model versus configuration the harness enforces.
            </>
          }
        >
          <ConfigLayers />
        </Figure>
      );
    case "eval-testing-and-debugging":
      return (
        <Figure
          caption={
            <>
              One item, one question. Everything upstream of a well-formed 200 is yours to fix in code; everything
              downstream is a prompt, context, tool or model-tier problem.
            </>
          }
        >
          <FailureIsolation />
        </Figure>
      );
    case "model-selection-and-optimization":
      return (
        <Figure
          caption={
            <>
              Caching is a prefix match, so position is everything: stable content first, volatile content last. One
              timestamp in the system prompt disables the whole thing silently.
            </>
          }
        >
          <CachePrefix />
        </Figure>
      );
    case "prompt-and-context-engineering":
      return (
        <Figure
          caption={
            <>
              Three cures that are not interchangeable. Pruning deletes, compaction summarises, isolation keeps the
              raw material out of this window in the first place.
            </>
          }
        >
          <ContextRemedies />
        </Figure>
      );
    case "security-and-safety":
      return (
        <Figure
          caption={
            <>
              The answer to almost every injection item is this shape: untrusted content stays data, and the
              sensitive action is gated by something that runs whether or not the model cooperates.
            </>
          }
        >
          <TrustBoundary />
        </Figure>
      );
    case "tools-and-mcps":
      return (
        <Figure
          caption={
            <>
              Read the scenario for who else needs the capability. One app means a custom tool; several apps and
              independent maintenance means an MCP server.
            </>
          }
        >
          <ToolChoice />
        </Figure>
      );
    default:
      return null;
  }
}

/* ------------------------------------------------- domain 3 — the deep dive */

export function ClaudeMdScopes() {
  const rows = [
    {
      y: 46,
      scope: "managed policy",
      path: "/etc/claude-code/CLAUDE.md",
      reach: "everyone in the org",
      git: "set by the org",
      colour: "var(--flag)",
    },
    {
      y: 100,
      scope: "user",
      path: "~/.claude/CLAUDE.md",
      reach: "just you — every project",
      git: "never in a repo",
      colour: "currentColor",
    },
    {
      y: 154,
      scope: "project",
      path: "./CLAUDE.md  or  ./.claude/CLAUDE.md",
      reach: "the whole team",
      git: "commit it",
      colour: "var(--model)",
    },
    {
      y: 208,
      scope: "local",
      path: "./CLAUDE.local.md",
      reach: "just you — this repo only",
      git: ".gitignore it",
      colour: "var(--code)",
    },
  ];
  return (
    <svg
      viewBox="0 0 680 300"
      role="img"
      aria-label="The four CLAUDE.md scopes — managed policy, user, project and local — each with its file path, who it reaches and whether it belongs in git."
      style={{ minWidth: 600 }}
    >
      <text x="14" y="22" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        scope
      </text>
      <text x="150" y="22" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        file
      </text>
      <text x="398" y="22" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        who it reaches
      </text>
      <text x="548" y="22" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        in git?
      </text>
      <path d="M8 30 L672 30" stroke="var(--rule)" />
      {rows.map((r) => (
        <g key={r.scope}>
          <rect x="8" y={r.y} width="664" height="42" fill="none" stroke="var(--rule)" />
          <rect x="8" y={r.y} width="4" height="42" fill={r.colour} />
          <text x="22" y={r.y + 26} fontSize="12" fill={r.colour}>
            {r.scope}
          </text>
          <text x="150" y={r.y + 26} fontSize="11" fontFamily={MONO} fill="currentColor">
            {r.path}
          </text>
          <text x="398" y={r.y + 26} fontSize="11" fill="currentColor">
            {r.reach}
          </text>
          <text x="548" y={r.y + 26} fontSize="11" fontFamily={MONO} fill="var(--muted)">
            {r.git}
          </text>
        </g>
      ))}
      <text x="8" y="272" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        all four compose into one session — they do not replace each other
      </text>
      <text x="8" y="290" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        AGENTS.md is read only when none of the three project-side files exists here or above
      </text>
    </svg>
  );
}

export function SettingsPrecedence() {
  const rungs = [
    { y: 34, label: "managed settings", note: "org policy — nothing below can override it", colour: "var(--flag)" },
    { y: 84, label: "--settings <json>", note: "one session, from the command line", colour: "var(--code)" },
    { y: 134, label: ".claude/settings.local.json", note: "your overrides for this project — not in git", colour: "currentColor" },
    { y: 184, label: ".claude/settings.json", note: "the team's shared file — commit it", colour: "var(--model)" },
    { y: 234, label: "~/.claude/settings.json", note: "your personal default everywhere", colour: "currentColor" },
  ];
  return (
    <svg
      viewBox="0 0 680 310"
      role="img"
      aria-label="The settings.json precedence ladder, highest first: managed settings, the --settings flag, project local, shared project, then user settings."
      style={{ minWidth: 600 }}
    >
      <Markers id="sp" />
      {rungs.map((r, i) => (
        <g key={r.label}>
          <rect x="40" y={r.y} width="470" height="40" fill="none" stroke={r.colour} strokeWidth={i === 0 ? 2 : 1} />
          <text x="54" y={r.y + 18} fontSize="12" fontFamily={MONO} fill={r.colour}>
            {r.label}
          </text>
          <text x="54" y={r.y + 33} fontSize="11" fill="var(--muted)">
            {r.note}
          </text>
        </g>
      ))}
      <path d="M26 44 L26 262" stroke="var(--flag)" markerStart="url(#sp-arf)" />
      <text x="4" y="150" fontSize="11" fontFamily={MONO} fill="var(--muted)" transform="rotate(-90 14 150)">
        wins
      </text>
      <rect x="528" y="34" width="144" height="40" fill="none" stroke="var(--flag)" />
      <text x="540" y="52" fontSize="11" fill="var(--flag)">
        locked
      </text>
      <text x="540" y="67" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        no key beats it
      </text>
      <text x="528" y="190" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        a deny here
      </text>
      <text x="528" y="206" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        survives an allow
      </text>
      <text x="528" y="222" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        written below it
      </text>
      <text x="40" y="292" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        settings.local.json is created for you the first time you grant a standing approval
      </text>
    </svg>
  );
}

export function MemoryVsClaudeMd() {
  return (
    <svg
      viewBox="0 0 680 300"
      role="img"
      aria-label="CLAUDE.md compared with auto memory: you write one, Claude writes the other, and only the first 200 lines or 25KB of the memory index loads at session start."
      style={{ minWidth: 600 }}
    >
      <Markers id="mv" />
      <rect x="8" y="20" width="310" height="150" fill="none" stroke="var(--model)" />
      <text x="22" y="44" fontSize="13" fill="var(--model)">
        CLAUDE.md
      </text>
      <text x="22" y="68" fontSize="11" fill="currentColor">
        written by YOU
      </text>
      <text x="22" y="90" fontSize="11" fill="currentColor">
        holds instructions and rules
      </text>
      <text x="22" y="112" fontSize="11" fill="currentColor">
        four scopes: managed / user / project / local
      </text>
      <text x="22" y="140" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        loads in full, every session
      </text>

      <rect x="362" y="20" width="310" height="150" fill="none" stroke="var(--code)" />
      <text x="376" y="44" fontSize="13" fill="var(--code)">
        auto memory
      </text>
      <text x="376" y="68" fontSize="11" fill="currentColor">
        written by CLAUDE
      </text>
      <text x="376" y="90" fontSize="11" fill="currentColor">
        holds learnings and patterns
      </text>
      <text x="376" y="112" fontSize="11" fontFamily={MONO} fill="currentColor">
        ~/.claude/projects/&lt;project&gt;/memory/
      </text>
      <text x="376" y="140" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        only the START of the index loads
      </text>

      <path d="M517 172 L517 200" stroke="var(--code)" markerEnd="url(#mv-arc)" />
      <rect x="362" y="202" width="150" height="56" fill="none" stroke="var(--flag)" />
      <text x="374" y="222" fontSize="11" fontFamily={MONO} fill="currentColor">
        MEMORY.md
      </text>
      <text x="374" y="238" fontSize="11" fill="var(--flag)">
        first 200 lines
      </text>
      <text x="374" y="252" fontSize="11" fill="var(--flag)">
        or 25KB — at launch
      </text>
      <rect x="522" y="202" width="150" height="56" fill="none" stroke="var(--rule)" />
      <text x="534" y="222" fontSize="11" fontFamily={MONO} fill="currentColor">
        topic files
      </text>
      <text x="534" y="238" fontSize="11" fill="var(--muted)">
        read on demand,
      </text>
      <text x="534" y="252" fontSize="11" fill="var(--muted)">
        not at launch
      </text>

      <text x="22" y="212" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        four memory types
      </text>
      <text x="22" y="230" fontSize="11" fill="currentColor">
        user · feedback · project · reference
      </text>
      <text x="22" y="254" fontSize="11" fontFamily={MONO} fill="var(--code)">
        &#123;&quot;autoMemoryEnabled&quot;: false&#125; turns it off
      </text>
      <text x="8" y="288" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        auto memory is per repository, and it is shared across that repo&rsquo;s worktrees
      </text>
    </svg>
  );
}

export function RulesVsImports() {
  return (
    <svg
      viewBox="0 0 680 270"
      role="img"
      aria-label="Splitting a CLAUDE.md with @imports costs the same context because imports load at launch, while path-scoped rules load only when a matching file is touched."
      style={{ minWidth: 600 }}
    >
      <Markers id="ri" />
      <rect x="8" y="90" width="150" height="54" fill="none" stroke="currentColor" />
      <text x="22" y="114" fontSize="12" fill="currentColor">
        a long CLAUDE.md
      </text>
      <text x="22" y="132" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        you want it smaller
      </text>

      <path d="M160 108 L250 58" stroke="var(--flag)" markerEnd="url(#ri-arf)" />
      <path d="M160 128 L250 182" stroke="var(--model)" markerEnd="url(#ri-arm)" />

      <rect x="254" y="26" width="418" height="70" fill="none" stroke="var(--flag)" />
      <text x="268" y="48" fontSize="12" fontFamily={MONO} fill="var(--flag)">
        @docs/git-instructions.md
      </text>
      <text x="268" y="68" fontSize="11" fill="currentColor">
        tidier to read &mdash; but the imported file loads at launch too
      </text>
      <text x="268" y="86" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        &times; context cost is unchanged
      </text>

      <rect x="254" y="150" width="418" height="92" fill="none" stroke="var(--model)" />
      <text x="268" y="172" fontSize="12" fontFamily={MONO} fill="var(--model)">
        .claude/rules/api.md
      </text>
      <text x="268" y="192" fontSize="11" fontFamily={MONO} fill="currentColor">
        paths: [&quot;src/api/**/*.ts&quot;]
      </text>
      <text x="268" y="212" fontSize="11" fill="currentColor">
        loads ONLY when Claude touches a matching file
      </text>
      <text x="268" y="232" fontSize="11" fontFamily={MONO} fill="var(--model)">
        &#10003; editing CSS? the API rule never loads
      </text>
      <text x="8" y="262" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        paths is the only field rules support &mdash; not include, not files, not globs
      </text>
    </svg>
  );
}

export function AutoModeGate() {
  return (
    <svg
      viewBox="0 0 680 268"
      role="img"
      aria-label="In auto mode an action passes through permissions.deny, then permissions.ask, then the classifier — deny blocks before the classifier is ever consulted."
      style={{ minWidth: 600 }}
    >
      <Markers id="am" />
      <rect x="8" y="94" width="112" height="46" fill="none" stroke="currentColor" />
      <text x="20" y="114" fontSize="11" fill="currentColor">
        Claude wants
      </text>
      <text x="20" y="130" fontSize="11" fill="currentColor">
        to run something
      </text>

      <path d="M122 117 L160 117" stroke="currentColor" markerEnd="url(#am-ar)" />
      <rect x="162" y="94" width="132" height="46" fill="none" stroke="var(--flag)" strokeWidth="2" />
      <text x="174" y="114" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        permissions.deny
      </text>
      <text x="174" y="130" fontSize="10" fill="var(--muted)">
        checked first of all
      </text>
      <path d="M228 142 L228 190" stroke="var(--flag)" markerEnd="url(#am-arf)" />
      <text x="236" y="186" fontSize="11" fill="var(--flag)">
        blocked &mdash; and nothing can undo it
      </text>

      <path d="M296 117 L330 117" stroke="currentColor" markerEnd="url(#am-ar)" />
      <rect x="332" y="94" width="124" height="46" fill="none" stroke="var(--code)" />
      <text x="344" y="114" fontSize="11" fontFamily={MONO} fill="var(--code)">
        permissions.ask
      </text>
      <text x="344" y="130" fontSize="10" fill="var(--muted)">
        always prompts you
      </text>
      <path d="M394 142 L394 174" stroke="var(--code)" markerEnd="url(#am-arc)" />
      <text x="402" y="170" fontSize="11" fill="var(--code)">
        your call, every time
      </text>

      <path d="M458 117 L492 117" stroke="currentColor" markerEnd="url(#am-ar)" />
      <rect x="494" y="94" width="124" height="46" fill="none" stroke="var(--model)" />
      <text x="506" y="114" fontSize="11" fill="var(--model)">
        the classifier
      </text>
      <text x="506" y="130" fontSize="10" fill="var(--muted)">
        auto mode only
      </text>
      <path d="M620 117 L656 117" stroke="var(--model)" markerEnd="url(#am-arm)" />
      <text x="596" y="80" fontSize="11" fill="var(--model)">
        runs
      </text>

      <text x="8" y="40" fontSize="12" fill="currentColor">
        Auto mode replaces the prompt, not your rules.
      </text>
      <text x="8" y="60" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        the classifier is consulted last, and only for what deny and ask did not already decide
      </text>
      <text x="8" y="222" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        a boundary you only said in chat can vanish when context is compacted &mdash; write it in settings.json
      </text>
      <text x="8" y="242" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        project settings cannot start anyone in auto or bypassPermissions &mdash;
      </text>
      <text x="8" y="260" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        only personal settings, managed settings, or a command-line flag can
      </text>
    </svg>
  );
}

/* ------------------------------------------------- domain 2 — the deep dive */

export function StatelessResend() {
  return (
    <svg
      viewBox="0 0 680 280"
      role="img"
      aria-label="The Messages API keeps no session, so every turn resends the whole conversation; context and cost grow with each turn."
      style={{ minWidth: 600 }}
    >
      <Markers id="sr" />
      <text x="8" y="22" fontSize="12" fill="currentColor">
        The API has no memory. Your code is the conversation store.
      </text>
      {[
        { x: 8, label: "turn 1", blocks: 1 },
        { x: 180, label: "turn 2", blocks: 3 },
        { x: 352, label: "turn 3", blocks: 5 },
      ].map((t) => (
        <g key={t.label}>
          <text x={t.x} y="52" fontSize="11" fontFamily={MONO} fill="var(--muted)">
            {t.label}
          </text>
          <rect x={t.x} y="60" width="152" height={16 * t.blocks + 10} fill="none" stroke="currentColor" />
          {Array.from({ length: t.blocks }).map((_, i) => (
            <rect
              key={i}
              x={t.x + 8}
              y={65 + i * 16}
              width="136"
              height="11"
              fill={i === t.blocks - 1 ? "var(--model)" : "var(--rule)"}
            />
          ))}
          <text x={t.x} y={60 + 16 * t.blocks + 26} fontSize="10" fontFamily={MONO} fill="var(--muted)">
            you resend all {t.blocks}
          </text>
        </g>
      ))}
      <path d="M164 92 L176 92" stroke="currentColor" markerEnd="url(#sr-ar)" />
      <path d="M336 108 L348 108" stroke="currentColor" markerEnd="url(#sr-ar)" />
      <rect x="520" y="60" width="152" height="86" fill="none" stroke="var(--model)" />
      <text x="532" y="80" fontSize="11" fill="var(--model)">
        green = the new turn
      </text>
      <text x="532" y="100" fontSize="11" fill="currentColor">
        grey = history you
      </text>
      <text x="532" y="114" fontSize="11" fill="currentColor">
        pay for again
      </text>
      <text x="532" y="136" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        cap: 32 MB &rarr; 413
      </text>
      <text x="8" y="196" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        &times; an image seen in turn 1 is NOT remembered &mdash; the bytes or the file_id must be in every request
      </text>
      <text x="8" y="216" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        &times; thinking blocks must go back complete, with their signature &mdash; editing or dropping them is a 400
      </text>
      <text x="8" y="244" fontSize="11" fontFamily={MONO} fill="var(--model)">
        &#10003; Files API: upload once, then send a short file_id instead of 2 MB of base64 every turn
      </text>
      <text x="8" y="264" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        loop while stop_reason == &quot;tool_use&quot;; any other stop_reason ends it
      </text>
    </svg>
  );
}

export function WaitPatterns() {
  const rows = [
    {
      y: 46,
      name: "blocking  messages.create",
      wait: "the thread waits for the whole Message",
      win: "scripts, CLI, one-at-a-time workers",
      colour: "currentColor",
    },
    {
      y: 100,
      name: "AsyncAnthropic + await",
      wait: "the coroutine yields while in flight",
      win: "a service already on an event loop",
      colour: "currentColor",
    },
    {
      y: 154,
      name: "messages.stream",
      wait: "events over one open connection",
      win: "a user is watching, or max_tokens is huge",
      colour: "var(--model)",
    },
    {
      y: 208,
      name: "Message Batches (submit & poll)",
      wait: "store an id, check processing_status later",
      win: "bulk work nobody is waiting on — 50% cheaper",
      colour: "var(--code)",
    },
  ];
  return (
    <svg
      viewBox="0 0 680 300"
      role="img"
      aria-label="Four ways to wait for the same Messages request: blocking, async await, streaming, and submit-and-poll batches, each with the workload it fits."
      style={{ minWidth: 600 }}
    >
      <text x="8" y="22" fontSize="12" fill="currentColor">
        Same JSON request, same Message back. Only <tspan fontStyle="italic">how you wait</tspan> changes.
      </text>
      {rows.map((r) => (
        <g key={r.name}>
          <rect x="8" y={r.y} width="664" height="42" fill="none" stroke="var(--rule)" />
          <rect x="8" y={r.y} width="4" height="42" fill={r.colour} />
          <text x="22" y={r.y + 18} fontSize="11" fontFamily={MONO} fill={r.colour}>
            {r.name}
          </text>
          <text x="22" y={r.y + 33} fontSize="10" fill="var(--muted)">
            {r.wait}
          </text>
          <text x="330" y={r.y + 26} fontSize="11" fill="currentColor">
            {r.win}
          </text>
        </g>
      ))}
      <text x="8" y="272" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        &times; overload inside a started stream arrives as an error event, not HTTP 529 &mdash; it needs its own path
      </text>
      <text x="8" y="292" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        pick on latency and workload shape, never on what the response contains
      </text>
    </svg>
  );
}

export function InstructionFrame() {
  return (
    <svg
      viewBox="0 0 680 300"
      role="img"
      aria-label="The instruction frame: system prompt and loaded instruction files are trusted channels, while the per-task user message is where untrusted text must go."
      style={{ minWidth: 600 }}
    >
      <Markers id="if" />
      <rect x="8" y="34" width="330" height="178" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="22" y="56" fontSize="12" fill="var(--model)">
        TRUSTED &mdash; read as instructions
      </text>
      <text x="22" y="82" fontSize="11" fontFamily={MONO} fill="currentColor">
        system prompt (and its append)
      </text>
      <text x="22" y="104" fontSize="11" fontFamily={MONO} fill="currentColor">
        CLAUDE.md / .claude/rules/
      </text>
      <text x="22" y="126" fontSize="11" fontFamily={MONO} fill="currentColor">
        skills, subagent prompts
      </text>
      <text x="22" y="156" fontSize="11" fill="currentColor">
        what is true for EVERY task
      </text>
      <text x="22" y="176" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        build commands, standards, architecture
      </text>
      <text x="22" y="198" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        keep each file under ~200 lines
      </text>

      <rect x="350" y="34" width="322" height="178" fill="none" stroke="var(--code)" strokeWidth="2" />
      <text x="364" y="56" fontSize="12" fill="var(--code)">
        UNTRUSTED &mdash; material to work on
      </text>
      <text x="364" y="82" fontSize="11" fontFamily={MONO} fill="currentColor">
        the per-task user message
      </text>
      <text x="364" y="112" fontSize="11" fill="currentColor">
        the ticket body, the customer email,
      </text>
      <text x="364" y="130" fontSize="11" fill="currentColor">
        the fetched page, the tool result
      </text>
      <text x="364" y="160" fontSize="11" fill="currentColor">
        what is true for THIS task only
      </text>
      <text x="364" y="190" fontSize="10" fontFamily={MONO} fill="var(--flag)">
        never paste this into the left box
      </text>

      <path d="M510 216 L510 244" stroke="var(--flag)" markerEnd="url(#if-arf)" />
      <text x="364" y="262" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        a ticket put into system_prompt.append gains the standing of your own rules
      </text>
      <text x="8" y="286" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        Agent SDK defaults to a MINIMAL system prompt &mdash; ask for &#123;type:&quot;preset&quot;, preset:&quot;claude_code&quot;&#125; to get the CLI&rsquo;s
      </text>
    </svg>
  );
}

export function ModelHardLimits() {
  const rows = [
    { y: 50, m: "Fable 5.1", ctx: "1M", out: "128K", lat: "slower", note: "hours-long agentic work" },
    { y: 96, m: "Opus 5.5", ctx: "1M", out: "128K", lat: "moderate", note: "the usual starting point" },
    { y: 142, m: "Sonnet 5.5", ctx: "1M", out: "128K", lat: "fast", note: "everyday coding and tools" },
    { y: 188, m: "Haiku 4.5", ctx: "200K", out: "64K", lat: "fastest", note: "high volume, tight latency" },
  ];
  return (
    <svg
      viewBox="0 0 680 290"
      role="img"
      aria-label="Context window and maximum output are hard limits that eliminate models outright; three current models share a 1M window while Haiku has 200K."
      style={{ minWidth: 600 }}
    >
      <text x="8" y="20" fontSize="12" fill="currentColor">
        Hard limits first. They eliminate models outright &mdash; no cost or speed trade.
      </text>
      <text x="22" y="42" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        model
      </text>
      <text x="170" y="42" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        context
      </text>
      <text x="250" y="42" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        max out
      </text>
      <text x="336" y="42" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        latency
      </text>
      <text x="424" y="42" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        reach for it when
      </text>
      {rows.map((r) => (
        <g key={r.m}>
          <rect
            x="8"
            y={r.y}
            width="664"
            height="38"
            fill="none"
            stroke={r.ctx === "200K" ? "var(--flag)" : "var(--rule)"}
          />
          <text x="22" y={r.y + 24} fontSize="12" fill="currentColor">
            {r.m}
          </text>
          <text x="170" y={r.y + 24} fontSize="12" fontFamily={MONO} fill={r.ctx === "200K" ? "var(--flag)" : "var(--model)"}>
            {r.ctx}
          </text>
          <text x="250" y={r.y + 24} fontSize="12" fontFamily={MONO} fill="currentColor">
            {r.out}
          </text>
          <text x="336" y={r.y + 24} fontSize="11" fill="var(--muted)">
            {r.lat}
          </text>
          <text x="424" y={r.y + 24} fontSize="11" fill="currentColor">
            {r.note}
          </text>
        </g>
      ))}
      <text x="8" y="248" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        &times; &ldquo;a huge single request needs the most capable model&rdquo; &mdash; no, three models hold 1M; only Haiku is ruled out
      </text>
      <text x="8" y="268" fontSize="11" fontFamily={MONO} fill="var(--model)">
        &#10003; then decide on cost per COMPLETED task, measured on an eval &mdash; never on price per token
      </text>
      <text x="8" y="286" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        names and prices are as the CertSafari lesson states them; the 1M-vs-200K split and the tier ordering are what gets tested
      </text>
    </svg>
  );
}

export function LifecycleStates() {
  const states = [
    { x: 8, label: "Active", note: "safe for new work", colour: "var(--model)" },
    { x: 178, label: "Legacy", note: "no longer updated", colour: "currentColor" },
    { x: 348, label: "Deprecated", note: "still works, has a date", colour: "var(--code)" },
    { x: 518, label: "Retired", note: "requests fail", colour: "var(--flag)" },
  ];
  return (
    <svg
      viewBox="0 0 680 230"
      role="img"
      aria-label="The four model lifecycle states — active, legacy, deprecated, retired — with the 60-day notice and the rule that nothing is auto-rerouted."
      style={{ minWidth: 600 }}
    >
      <Markers id="ls" />
      {states.map((s, i) => (
        <g key={s.label}>
          <rect x={s.x} y="56" width="146" height="54" fill="none" stroke={s.colour} strokeWidth={i === 3 ? 2 : 1} />
          <text x={s.x + 14} y="80" fontSize="13" fill={s.colour}>
            {s.label}
          </text>
          <text x={s.x + 14} y="98" fontSize="10" fontFamily={MONO} fill="var(--muted)">
            {s.note}
          </text>
          {i < 3 && <path d={`M${s.x + 148} 83 L${s.x + 168} 83`} stroke="currentColor" markerEnd="url(#ls-ar)" />}
        </g>
      ))}
      <text x="8" y="30" fontSize="12" fill="currentColor">
        Deprecation is a warning window. Retirement ends the service.
      </text>
      <text x="348" y="134" fontSize="11" fontFamily={MONO} fill="var(--code)">
        at least 60 days&rsquo; notice
      </text>
      <text x="518" y="134" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        no auto-reroute
      </text>
      <text x="8" y="170" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        &times; Bedrock and Google Cloud set their OWN retirement dates &mdash; track them separately
      </text>
      <text x="8" y="190" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        Anthropic&rsquo;s own schedule covers the Claude API, Claude Platform on AWS and Microsoft Foundry
      </text>
      <text x="8" y="214" fontSize="11" fontFamily={MONO} fill="var(--model)">
        &#10003; pin an exact model ID in ONE config place, test the new one on an eval, then move the pin
      </text>
    </svg>
  );
}

/* --------------------------------------- registry for the deep-dive pages */

const DEEP_FIGS: Record<string, () => ReactNode> = {
  ClaudeMdScopes,
  SettingsPrecedence,
  MemoryVsClaudeMd,
  RulesVsImports,
  AutoModeGate,
  StatelessResend,
  WaitPatterns,
  InstructionFrame,
  ModelHardLimits,
  LifecycleStates,
  ErrorTriage,
  WhatFillsTheWindow,
  ThreeInputFields,
  EffortVsFast,
  SamplingVariance,
  AutonomyLadder,
  BuildAndHost,
  QueryLoopMessages,
  PromptPlacement,
  FormatVsStrict,
  ContextEditingDials,
  ExecutionBuckets,
  McpRoles,
  SkillLoading,
  HookEventMap,
  KeyLifecycle,
  ControlFlow,
  SubagentIsolation,
  RequestPath,
  FailureIsolation,
  CachePrefix,
  ContextRemedies,
  TrustBoundary,
  ToolChoice,
};

export function DeepDiagram({ name }: { name: string }) {
  const Fig = DEEP_FIGS[name];
  return Fig ? <Fig /> : null;
}

/* ------------------------------------------------- domain 4 — the deep dive */

export function ErrorTriage() {
  return (
    <svg
      viewBox="0 0 680 320"
      role="img"
      aria-label="Error triage: 4xx means fix the request, 5xx and 529 mean retry with backoff, and 429 splits into three different cases depending on retry-after and error_code."
      style={{ minWidth: 600 }}
    >
      <Markers id="et" />
      <rect x="8" y="16" width="130" height="40" fill="none" stroke="currentColor" />
      <text x="20" y="34" fontSize="11" fill="currentColor">
        a request fails
      </text>
      <text x="20" y="49" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        read the status first
      </text>

      <path d="M140 28 L176 28" stroke="currentColor" markerEnd="url(#et-ar)" />
      <rect x="178" y="8" width="150" height="40" fill="none" stroke="var(--flag)" strokeWidth="2" />
      <text x="190" y="26" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        400 401 402 403 404
      </text>
      <text x="190" y="40" fontSize="10" fill="var(--muted)">
        your bug &mdash; never retry
      </text>

      <path d="M140 40 L176 72" stroke="currentColor" markerEnd="url(#et-ar)" />
      <rect x="178" y="56" width="150" height="40" fill="none" stroke="var(--model)" />
      <text x="190" y="74" fontSize="11" fontFamily={MONO} fill="var(--model)">
        500 504 529
      </text>
      <text x="190" y="88" fontSize="10" fill="var(--muted)">
        retry, backoff + jitter
      </text>

      <path d="M140 48 L176 120" stroke="currentColor" markerEnd="url(#et-ar)" />
      <rect x="178" y="104" width="150" height="40" fill="none" stroke="var(--code)" />
      <text x="190" y="122" fontSize="11" fontFamily={MONO} fill="var(--code)">
        409 conflict_error
      </text>
      <text x="190" y="136" fontSize="10" fill="var(--muted)">
        fix the clash, then retry
      </text>

      <path d="M140 52 L176 176" stroke="currentColor" markerEnd="url(#et-ar)" />
      <rect x="178" y="158" width="150" height="40" fill="none" stroke="var(--code)" strokeWidth="2" />
      <text x="190" y="176" fontSize="11" fontFamily={MONO} fill="var(--code)">
        429 rate_limit_error
      </text>
      <text x="190" y="190" fontSize="10" fill="var(--flag)">
        NOT one thing &mdash; look closer
      </text>

      <path d="M330 178 L364 150" stroke="var(--code)" markerEnd="url(#et-arc)" />
      <path d="M330 178 L364 206" stroke="var(--code)" markerEnd="url(#et-arc)" />
      <rect x="366" y="130" width="306" height="42" fill="none" stroke="var(--model)" />
      <text x="378" y="148" fontSize="11" fontFamily={MONO} fill="var(--model)">
        retry-after header present
      </text>
      <text x="378" y="163" fontSize="10" fill="currentColor">
        wait exactly that long, then retry &mdash; the SDK already does
      </text>

      <rect x="366" y="188" width="306" height="42" fill="none" stroke="var(--flag)" strokeWidth="2" />
      <text x="378" y="206" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        error_code = enforced_spend_limit_reached
      </text>
      <text x="378" y="221" fontSize="10" fill="currentColor">
        no retry-after &mdash; STOP retrying, raise the tier or wait
      </text>

      <rect x="366" y="248" width="306" height="42" fill="none" stroke="var(--flag)" />
      <text x="378" y="266" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        a 400 that starts &ldquo;You have reached your specified...&rdquo;
      </text>
      <text x="378" y="281" fontSize="10" fill="currentColor">
        your own spend limit &mdash; body is fine, raise or remove the limit
      </text>

      <text x="8" y="252" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        SDKs already retry
      </text>
      <text x="8" y="268" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        twice by default &mdash;
      </text>
      <text x="8" y="284" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        so an error that
      </text>
      <text x="8" y="300" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        reaches you already
      </text>
      <text x="8" y="316" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        survived them.
      </text>
    </svg>
  );
}

/* ------------------------------------------------- domain 5 — the deep dive */

export function WhatFillsTheWindow() {
  const parts = [
    { y: 48, label: "system prompt", w: 90 },
    { y: 74, label: "tool definitions — names, descriptions, schemas", w: 240 },
    { y: 100, label: "every message so far, kept in full", w: 300 },
    { y: 126, label: "tool_use and tool_result blocks", w: 200 },
    { y: 152, label: "images and documents", w: 150 },
    { y: 178, label: "the output Claude writes this turn", w: 190 },
    { y: 204, label: "its thinking tokens — billed as output", w: 215 },
  ];
  return (
    <svg
      viewBox="0 0 680 290"
      role="img"
      aria-label="Everything in a request counts toward the context window — system prompt, tool definitions, all messages, tool results, images, the output and the thinking tokens."
      style={{ minWidth: 600 }}
    >
      <text x="8" y="22" fontSize="12" fill="currentColor">
        The context window is working memory for ONE request. All of this sits inside it:
      </text>
      {parts.map((p) => (
        <g key={p.label}>
          <rect x="8" y={p.y} width={p.w} height="18" fill="var(--raised)" stroke="var(--rule)" />
          <text x="16" y={p.y + 13} fontSize="11" fill="currentColor">
            {p.label}
          </text>
        </g>
      ))}
      <rect x="440" y="44" width="232" height="92" fill="none" stroke="var(--flag)" />
      <text x="452" y="64" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        caching does NOT free
      </text>
      <text x="452" y="80" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        window space
      </text>
      <text x="452" y="102" fontSize="10" fill="currentColor">
        it changes the PRICE of those
      </text>
      <text x="452" y="116" fontSize="10" fill="currentColor">
        tokens, not whether they occupy
      </text>
      <text x="452" y="130" fontSize="10" fill="currentColor">
        the window
      </text>
      <rect x="440" y="150" width="232" height="72" fill="none" stroke="var(--code)" />
      <text x="452" y="170" fontSize="11" fontFamily={MONO} fill="var(--code)">
        context rot
      </text>
      <text x="452" y="190" fontSize="10" fill="currentColor">
        as the window fills, accuracy and
      </text>
      <text x="452" y="204" fontSize="10" fill="currentColor">
        recall degrade. Bigger is not
      </text>
      <text x="452" y="218" fontSize="10" fill="currentColor">
        automatically better.
      </text>
      <text x="8" y="246" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        English: one token &asymp; 3.5 characters &mdash; 7,000 characters is roughly 2,000 tokens, not 7,000
      </text>
      <text x="8" y="266" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        the ratio changes by language; count with count_tokens, never with another vendor&rsquo;s tokenizer
      </text>
      <text x="8" y="286" fontSize="11" fontFamily={MONO} fill="var(--model)">
        &#10003; few-shot examples work because they sit in this window &mdash; they teach nothing permanent
      </text>
    </svg>
  );
}

export function ThreeInputFields() {
  return (
    <svg
      viewBox="0 0 680 250"
      role="img"
      aria-label="Prompt caching splits input into three separately billed usage fields; logging input_tokens alone badly under-reports the real total."
      style={{ minWidth: 600 }}
    >
      <Markers id="ti" />
      <text x="8" y="22" fontSize="12" fill="currentColor">
        Caching splits input into THREE billed fields. Total input is the sum of all three.
      </text>
      <rect x="8" y="40" width="214" height="70" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="20" y="60" fontSize="11" fontFamily={MONO} fill="var(--model)">
        cache_read_input_tokens
      </text>
      <text x="20" y="78" fontSize="11" fill="currentColor">
        served from the cache
      </text>
      <text x="20" y="98" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        cheapest &mdash; a fraction of base
      </text>

      <rect x="232" y="40" width="214" height="70" fill="none" stroke="var(--code)" />
      <text x="244" y="60" fontSize="11" fontFamily={MONO} fill="var(--code)">
        cache_creation_input_tokens
      </text>
      <text x="244" y="78" fontSize="11" fill="currentColor">
        written to the cache now
      </text>
      <text x="244" y="98" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        1.25x base (5 min) / 2x (1 h)
      </text>

      <rect x="456" y="40" width="216" height="70" fill="none" stroke="currentColor" />
      <text x="468" y="60" fontSize="11" fontFamily={MONO} fill="currentColor">
        input_tokens
      </text>
      <text x="468" y="78" fontSize="11" fill="currentColor">
        UNCACHED, after the last
      </text>
      <text x="468" y="92" fontSize="11" fill="currentColor">
        breakpoint only
      </text>
      <text x="468" y="104" fontSize="10" fontFamily={MONO} fill="var(--flag)">
        not the total
      </text>

      <path d="M564 112 L564 140" stroke="var(--flag)" markerEnd="url(#ti-arf)" />
      <rect x="310" y="144" width="362" height="58" fill="none" stroke="var(--flag)" strokeWidth="2" />
      <text x="322" y="164" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        the classic logging bug
      </text>
      <text x="322" y="182" fontSize="11" fill="currentColor">
        a 200,000-token cached document + a 50-token question
      </text>
      <text x="322" y="196" fontSize="11" fill="currentColor">
        shows input_tokens = 50, while 200,050 passed through
      </text>

      <text x="8" y="164" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        for rate limits:
      </text>
      <text x="8" y="182" fontSize="10" fill="currentColor">
        input_tokens and cache_creation
      </text>
      <text x="8" y="196" fontSize="10" fill="currentColor">
        count toward ITPM.
      </text>
      <text x="8" y="212" fontSize="10" fill="var(--model)">
        cache_read does NOT &mdash; so a high
      </text>
      <text x="8" y="226" fontSize="10" fill="var(--model)">
        cache rate buys headroom too.
      </text>
      <text x="310" y="226" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        count_tokens ignores caching entirely &mdash; it reports raw input size
      </text>
      <text x="310" y="244" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        and its answer is model-dependent, so re-count on both models when migrating
      </text>
    </svg>
  );
}

export function EffortVsFast() {
  return (
    <svg
      viewBox="0 0 680 236"
      role="img"
      aria-label="Effort and fast mode are opposites: effort cuts cost by doing less work, while fast mode does the same work faster and charges a premium."
      style={{ minWidth: 600 }}
    >
      <Markers id="ef" />
      <rect x="8" y="34" width="326" height="138" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="22" y="56" fontSize="13" fill="var(--model)">
        effort &mdash; output_config.effort
      </text>
      <text x="22" y="80" fontSize="11" fontFamily={MONO} fill="currentColor">
        low · medium · high · xhigh · max
      </text>
      <text x="22" y="102" fontSize="11" fill="currentColor">
        Claude does LESS work &rarr; fewer tokens &rarr; less money
      </text>
      <text x="22" y="122" fontSize="11" fill="currentColor">
        applies to every output token: text, tool calls, thinking
      </text>
      <text x="22" y="146" fontSize="10" fontFamily={MONO} fill="var(--flag)">
        changing it invalidates cached prefixes &mdash; re-measure cost
      </text>
      <text x="22" y="164" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        Claude Haiku 4.5 does not support effort at all
      </text>

      <rect x="346" y="34" width="326" height="138" fill="none" stroke="var(--code)" strokeWidth="2" />
      <text x="360" y="56" fontSize="13" fill="var(--code)">
        fast mode &mdash; speed: &quot;fast&quot;
      </text>
      <text x="360" y="80" fontSize="11" fontFamily={MONO} fill="currentColor">
        beta header + the beta messages endpoint
      </text>
      <text x="360" y="102" fontSize="11" fill="currentColor">
        SAME model, same weights, same capability
      </text>
      <text x="360" y="122" fontSize="11" fill="currentColor">
        up to 2.5x output tokens per second &mdash; and double the price
      </text>
      <text x="360" y="146" fontSize="10" fontFamily={MONO} fill="var(--flag)">
        raises OTPS, not time-to-first-token
      </text>
      <text x="360" y="164" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        Opus 5.5 / Opus 5 / Opus 4.8 only; never with the Batch API
      </text>

      <path d="M171 178 L171 198" stroke="var(--model)" markerEnd="url(#ef-arm)" />
      <path d="M509 178 L509 198" stroke="var(--code)" markerEnd="url(#ef-arc)" />
      <text x="8" y="216" fontSize="11" fontFamily={MONO} fill="var(--model)">
        cost too high, quality fine &rarr; lower effort first
      </text>
      <text x="346" y="216" fontSize="11" fontFamily={MONO} fill="var(--code)">
        a person is waiting on long output &rarr; pay for fast
      </text>
      <text x="8" y="234" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        quality still short after lowering effort? restore it. Still short? next tier up, at low effort.
      </text>
    </svg>
  );
}

export function SamplingVariance() {
  return (
    <svg
      viewBox="0 0 680 250"
      role="img"
      aria-label="The same prompt gives different answers because each token is sampled; temperature zero is not deterministic and newer models reject non-default sampling parameters."
      style={{ minWidth: 600 }}
    >
      <Markers id="sv" />
      <rect x="8" y="46" width="130" height="38" fill="none" stroke="currentColor" />
      <text x="20" y="70" fontSize="11" fill="currentColor">
        one fixed prompt
      </text>
      <path d="M140 58 L176 40" stroke="currentColor" markerEnd="url(#sv-ar)" />
      <path d="M140 72 L176 92" stroke="currentColor" markerEnd="url(#sv-ar)" />
      <rect x="178" y="22" width="150" height="34" fill="none" stroke="var(--code)" />
      <text x="190" y="44" fontSize="11" fill="var(--code)">
        run 1 &mdash; one wording
      </text>
      <rect x="178" y="76" width="150" height="34" fill="none" stroke="var(--code)" />
      <text x="190" y="98" fontSize="11" fill="var(--code)">
        run 2 &mdash; another
      </text>
      <text x="8" y="116" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        each token is sampled,
      </text>
      <text x="8" y="130" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        not always the likeliest
      </text>

      <rect x="346" y="22" width="326" height="88" fill="none" stroke="var(--flag)" strokeWidth="2" />
      <text x="358" y="42" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        temperature 0 is NOT determinism
      </text>
      <text x="358" y="60" fontSize="11" fill="currentColor">
        it only favours the most probable choices
      </text>
      <text x="358" y="78" fontSize="11" fill="currentColor">
        identical inputs still vary &mdash; first-party AND
      </text>
      <text x="358" y="92" fontSize="11" fill="currentColor">
        every third-party cloud provider alike
      </text>

      <rect x="346" y="122" width="326" height="56" fill="none" stroke="var(--flag)" />
      <text x="358" y="142" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        on the newest models: 400
      </text>
      <text x="358" y="162" fontSize="11" fill="currentColor">
        any non-default temperature, top_p or top_k is rejected
      </text>

      <rect x="8" y="150" width="326" height="56" fill="none" stroke="var(--model)" />
      <text x="20" y="170" fontSize="11" fontFamily={MONO} fill="var(--model)">
        so test what must HOLD
      </text>
      <text x="20" y="190" fontSize="11" fill="currentColor">
        structure, required fields, the label &mdash; never bytes
      </text>

      <text x="8" y="228" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        run each eval case more than once; store the response you ACTED on &mdash; a rerun is a new sample, not a replay
      </text>
      <text x="8" y="246" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        adaptive thinking also varies per run, so size budgets from a range, not from one measurement
      </text>
    </svg>
  );
}

/* ------------------------------------------------- domain 1 — the deep dive */

export function AutonomyLadder() {
  const rungs = [
    { y: 196, label: "a single LLM call", note: "with retrieval or examples — straightforward one-shot work", colour: "var(--model)" },
    { y: 148, label: "a fixed workflow", note: "prompt chaining · routing · parallelization — subtasks known in advance", colour: "var(--model)" },
    { y: 100, label: "orchestrator–workers", note: "the model picks the subtasks at runtime; the paths are not predefined", colour: "var(--code)" },
    { y: 52, label: "an autonomous agent", note: "the model directs its own process turn by turn — most flexible, slowest, dearest", colour: "var(--flag)" },
  ];
  return (
    <svg
      viewBox="0 0 680 270"
      role="img"
      aria-label="The autonomy ladder from a single call up to an autonomous agent, with the rule that you take the lowest rung that meets the requirement."
      style={{ minWidth: 600 }}
    >
      <Markers id="al" />
      {rungs.map((r) => (
        <g key={r.label}>
          <rect x="60" y={r.y} width="520" height="40" fill="none" stroke={r.colour} />
          <text x="74" y={r.y + 18} fontSize="12" fill={r.colour}>
            {r.label}
          </text>
          <text x="74" y={r.y + 33} fontSize="10" fill="var(--muted)">
            {r.note}
          </text>
        </g>
      ))}
      <path d="M44 212 L44 60" stroke="var(--flag)" markerEnd="url(#al-arf)" />
      <text x="20" y="150" fontSize="11" fontFamily={MONO} fill="var(--muted)" transform="rotate(-90 30 150)">
        more cost, more latency
      </text>
      <text x="60" y="30" fontSize="12" fill="currentColor">
        Take the LOWEST rung that meets the requirement. The exam rewards this every time.
      </text>
      <text x="596" y="118" fontSize="10" fontFamily={MONO} fill="var(--code)">
        the line
      </text>
      <text x="596" y="132" fontSize="10" fontFamily={MONO} fill="var(--code)">
        where the
      </text>
      <text x="596" y="146" fontSize="10" fontFamily={MONO} fill="var(--code)">
        model starts
      </text>
      <text x="596" y="160" fontSize="10" fontFamily={MONO} fill="var(--code)">
        deciding
      </text>
      <text x="60" y="258" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        a classifier whose label your if-statement reads is still a WORKFLOW — your code chose the path
      </text>
    </svg>
  );
}

export function BuildAndHost() {
  const rows = [
    {
      y: 54,
      name: "Client SDK — your own loop",
      harness: "you write it",
      host: "you host",
      note: "full control, or the beta tool runner",
    },
    {
      y: 104,
      name: "Claude Agent SDK",
      harness: "the SDK (Claude Code's loop)",
      host: "you host",
      note: "built-in file/bash/grep tools, MCP, sessions, hooks, subagents",
    },
    {
      y: 154,
      name: "Managed Agents — cloud env",
      harness: "Anthropic",
      host: "Anthropic",
      note: "Anthropic runs the loop AND the sandbox",
    },
    {
      y: 204,
      name: "Managed Agents — self-hosted sandbox",
      harness: "Anthropic",
      host: "your infra, tools only",
      note: "orchestration still Anthropic's; tool I/O still crosses their control plane",
    },
  ];
  return (
    <svg
      viewBox="0 0 680 300"
      role="img"
      aria-label="Four ways to build and host a Claude agent, separating who writes the harness from whose machine it runs on."
      style={{ minWidth: 600 }}
    >
      <text x="8" y="20" fontSize="12" fill="currentColor">
        Two questions, always: who writes the loop, and whose machine runs it?
      </text>
      <text x="22" y="44" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        option
      </text>
      <text x="270" y="44" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        harness
      </text>
      <text x="432" y="44" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        deployment
      </text>
      {rows.map((r, i) => (
        <g key={r.name}>
          <rect
            x="8"
            y={r.y}
            width="664"
            height="42"
            fill="none"
            stroke={i >= 2 ? "var(--model)" : "var(--rule)"}
            strokeWidth={i === 2 ? 2 : 1}
          />
          <text x="22" y={r.y + 18} fontSize="11" fill={i >= 2 ? "var(--model)" : "currentColor"}>
            {r.name}
          </text>
          <text x="22" y={r.y + 33} fontSize="10" fill="var(--muted)">
            {r.note}
          </text>
          <text x="270" y={r.y + 24} fontSize="11" fontFamily={MONO} fill="currentColor">
            {r.harness}
          </text>
          <text x="432" y={r.y + 24} fontSize="11" fontFamily={MONO} fill="currentColor">
            {r.host}
          </text>
        </g>
      ))}
      <text x="8" y="268" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        × &ldquo;self-hosted sandbox = the whole agent runs on my infra&rdquo; — no, only the TOOLS execute there
      </text>
      <text x="8" y="288" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        × Managed Agents cannot meet Zero Data Retention — history, state and outputs are stored server-side
      </text>
    </svg>
  );
}

export function QueryLoopMessages() {
  const steps = [
    { x: 8, w: 118, title: "SystemMessage", sub: "subtype init" },
    { x: 138, w: 128, title: "AssistantMessage", sub: "a tool call" },
    { x: 278, w: 118, title: "UserMessage", sub: "the tool result" },
    { x: 408, w: 128, title: "AssistantMessage", sub: "text, no tools" },
    { x: 548, w: 124, title: "ResultMessage", sub: "usage, cost, id" },
  ];
  return (
    <svg
      viewBox="0 0 680 250"
      role="img"
      aria-label="The fixed order of messages query() yields, with the repeating turn in the middle and the rule that the stream continues past ResultMessage."
      style={{ minWidth: 600 }}
    >
      <Markers id="ql" />
      <text x="8" y="22" fontSize="12" fill="currentColor">
        query() yields a STREAM of messages, in a fixed order. The exam asks you to sort them.
      </text>
      {steps.map((s, i) => (
        <g key={s.title + i}>
          <rect
            x={s.x}
            y="46"
            width={s.w}
            height="46"
            fill="none"
            stroke={i === 4 ? "var(--model)" : "currentColor"}
            strokeWidth={i === 4 ? 2 : 1}
          />
          <text x={s.x + 10} y="68" fontSize="11" fontFamily={MONO} fill={i === 4 ? "var(--model)" : "currentColor"}>
            {s.title}
          </text>
          <text x={s.x + 10} y="83" fontSize="10" fill="var(--muted)">
            {s.sub}
          </text>
          {i < 4 && <path d={`M${s.x + s.w + 2} 69 L${s.x + s.w + 10} 69`} stroke="currentColor" markerEnd="url(#ql-ar)" />}
        </g>
      ))}
      <path d="M200 96 L200 118 L340 118 L340 96" fill="none" stroke="var(--code)" />
      <text x="212" y="134" fontSize="11" fontFamily={MONO} fill="var(--code)">
        these two repeat — one full cycle = ONE turn
      </text>
      <rect x="8" y="150" width="326" height="56" fill="none" stroke="var(--flag)" />
      <text x="20" y="170" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        the stream does NOT end at ResultMessage
      </text>
      <text x="20" y="190" fontSize="11" fill="currentColor">
        some system events arrive after it — read until the stream ends
      </text>
      <rect x="346" y="150" width="326" height="56" fill="none" stroke="var(--code)" />
      <text x="358" y="170" fontSize="11" fontFamily={MONO} fill="var(--code)">
        subtype says why it stopped
      </text>
      <text x="358" y="190" fontSize="10" fill="currentColor">
        success · error_max_turns · error_max_budget_usd · error_during_execution
      </text>
      <text x="8" y="228" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        only success carries result text — on error_max_turns, save the session id and resume with a higher maxTurns
      </text>
      <text x="8" y="246" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        every query() starts a NEW session by default — a follow-up does not reach the previous subagent
      </text>
    </svg>
  );
}

/* ------------------------------------------------- domain 6 — the deep dive */

export function PromptPlacement() {
  return (
    <svg
      viewBox="0 0 680 300"
      role="img"
      aria-label="Where each kind of content belongs: standing rules in the system prompt, the task and long documents in the user message with documents before the query, and untrusted text wrapped and JSON-encoded."
      style={{ minWidth: 600 }}
    >
      <Markers id="pp" />
      <rect x="8" y="34" width="326" height="76" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="22" y="54" fontSize="12" fill="var(--model)">
        system prompt &mdash; what never changes
      </text>
      <text x="22" y="74" fontSize="11" fill="currentColor">
        the standing role, the tone, the rules
      </text>
      <text x="22" y="92" fontSize="11" fill="currentColor">
        they apply from turn one
      </text>

      <rect x="346" y="34" width="326" height="76" fill="none" stroke="var(--code)" strokeWidth="2" />
      <text x="360" y="54" fontSize="12" fill="var(--code)">
        user message &mdash; what changes
      </text>
      <text x="360" y="74" fontSize="11" fill="currentColor">
        this task, this document, this query
      </text>
      <text x="360" y="92" fontSize="11" fill="currentColor">
        and your instructions AFTER any tool result
      </text>

      <rect x="8" y="128" width="664" height="64" fill="none" stroke="currentColor" />
      <text x="22" y="148" fontSize="12" fill="currentColor">
        inside the user message, order matters
      </text>
      <text x="22" y="170" fontSize="11" fontFamily={MONO} fill="var(--model)">
        &lt;document index=&quot;1&quot;&gt;&lt;document_content&gt;&hellip;&lt;/&gt;&lt;source&gt;&hellip;&lt;/&gt;&lt;/document&gt;
      </text>
      <text x="22" y="186" fontSize="11" fill="currentColor">
        long documents (20k+ tokens) go BEFORE the query, on every model
      </text>
      <path d="M470 160 L560 160" stroke="var(--model)" markerEnd="url(#pp-arm)" />
      <text x="470" y="182" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        then the question
      </text>

      <rect x="8" y="208" width="664" height="60" fill="none" stroke="var(--flag)" strokeWidth="2" />
      <text x="22" y="228" fontSize="12" fill="var(--flag)">
        untrusted text &mdash; wrap it, label it, encode it
      </text>
      <text x="22" y="248" fontSize="11" fill="currentColor">
        put it in &lt;content&gt; or &lt;tool_output&gt; tags, say what it is and where it came from &mdash;
      </text>
      <text x="22" y="262" fontSize="11" fill="currentColor">
        and JSON-encode the string, so an attacker cannot close your quote or your tag to escape
      </text>
      <text x="8" y="290" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        tags alone do not seal the boundary &mdash; JSON encoding is what makes it unambiguous
      </text>
    </svg>
  );
}

export function FormatVsStrict() {
  return (
    <svg
      viewBox="0 0 680 250"
      role="img"
      aria-label="output_config.format constrains the message Claude writes, while strict true constrains the arguments Claude sends to a tool — two different knobs."
      style={{ minWidth: 600 }}
    >
      <Markers id="fs" />
      <text x="8" y="22" fontSize="12" fill="currentColor">
        Both are constrained decoding &mdash; sampling is restricted to schema-valid tokens AS it generates.
      </text>
      <text x="8" y="40" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        that is why it guarantees the shape; a prompt only improves the odds
      </text>

      <rect x="8" y="58" width="326" height="124" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="22" y="80" fontSize="12" fontFamily={MONO} fill="var(--model)">
        output_config.format
      </text>
      <text x="22" y="100" fontSize="11" fill="currentColor">
        constrains the MESSAGE Claude writes back
      </text>
      <text x="22" y="120" fontSize="11" fontFamily={MONO} fill="currentColor">
        type: &quot;json_schema&quot;
      </text>
      <text x="22" y="140" fontSize="11" fill="currentColor">
        result lands in the text content block
      </text>
      <text x="22" y="162" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        SDK: messages.parse(output_format=Model)
      </text>

      <rect x="346" y="58" width="326" height="124" fill="none" stroke="var(--code)" strokeWidth="2" />
      <text x="360" y="80" fontSize="12" fontFamily={MONO} fill="var(--code)">
        strict: true
      </text>
      <text x="360" y="100" fontSize="11" fill="currentColor">
        constrains the ARGUMENTS Claude sends a tool
      </text>
      <text x="360" y="120" fontSize="11" fontFamily={MONO} fill="currentColor">
        top level of the tool definition
      </text>
      <text x="360" y="140" fontSize="11" fill="currentColor">
        result lands in the tool_use input field
      </text>
      <text x="360" y="162" fontSize="10" fontFamily={MONO} fill="var(--flag)">
        NOT a field on tool_choice
      </text>

      <text x="8" y="204" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        minimum / maximum / minLength / maxLength are moved into field descriptions &mdash; a validating helper still checks them
      </text>
      <text x="8" y="222" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        additionalProperties: false is added to objects for you
      </text>
      <text x="8" y="242" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        &times; strict is rejected outright by the computer-use and browser-use toolsets
      </text>
    </svg>
  );
}

export function ContextEditingDials() {
  return (
    <svg
      viewBox="0 0 680 270"
      role="img"
      aria-label="The clear_tool_uses context-editing strategy and its dials — keep, clear_at_least, exclude_tools and clear_tool_inputs — plus the fact that each clear costs a cache write."
      style={{ minWidth: 600 }}
    >
      <Markers id="ce" />
      <text x="8" y="22" fontSize="12" fill="currentColor">
        Context editing runs SERVER-SIDE before the prompt reaches Claude. Your client keeps the full history.
      </text>
      <rect x="8" y="40" width="300" height="34" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="20" y="62" fontSize="12" fontFamily={MONO} fill="var(--model)">
        clear_tool_uses_20250919
      </text>
      <rect x="8" y="82" width="300" height="34" fill="none" stroke="var(--code)" />
      <text x="20" y="104" fontSize="12" fontFamily={MONO} fill="var(--code)">
        clear_thinking_20251015
      </text>
      <text x="20" y="136" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        beta: context-management-2025-06-27
      </text>

      {[
        { y: 40, k: "keep", v: "how many recent tool use/result pairs survive — default 3" },
        { y: 70, k: "clear_at_least", v: "skip the edit unless it frees at least this many tokens" },
        { y: 100, k: "exclude_tools", v: "tools whose results are never cleared" },
        { y: 130, k: "clear_tool_inputs", v: "also clear the call's parameters, not just its result" },
      ].map((d) => (
        <g key={d.k}>
          <text x="330" y={d.y + 14} fontSize="11" fontFamily={MONO} fill="var(--model)">
            {d.k}
          </text>
          <text x="330" y={d.y + 28} fontSize="10" fill="currentColor">
            {d.v}
          </text>
        </g>
      ))}

      <rect x="8" y="166" width="664" height="52" fill="none" stroke="var(--flag)" strokeWidth="2" />
      <text x="22" y="186" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        clearing is NOT free from a caching point of view
      </text>
      <text x="22" y="206" fontSize="11" fill="currentColor">
        every clear invalidates the cached prefix and costs a cache write &mdash; that is what clear_at_least is for
      </text>
      <text x="8" y="240" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        cleared results are replaced with placeholder text; the CALLS stay visible by default
      </text>
      <text x="8" y="260" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        clearing deletes · compaction summarises · the memory tool keeps files outside the window entirely
      </text>
    </svg>
  );
}

/* ------------------------------------------------- domain 8 — the deep dive */

export function ExecutionBuckets() {
  const buckets = [
    {
      y: 46,
      name: "user-defined client tools",
      who: "you write the schema AND run the code",
      res: "you build the tool_result",
      colour: "var(--model)",
    },
    {
      y: 112,
      name: "Anthropic-schema client tools",
      who: "schema is trained in — you still run the code",
      res: "you build the tool_result",
      colour: "var(--code)",
    },
    {
      y: 178,
      name: "server-executed tools",
      who: "Anthropic runs the code",
      res: "you build NOTHING — results arrive already attached",
      colour: "var(--flag)",
    },
  ];
  return (
    <svg
      viewBox="0 0 680 300"
      role="img"
      aria-label="Three execution buckets for tools: user-defined client tools, Anthropic-schema client tools, and server-executed tools, and which of them need you to return a tool_result."
      style={{ minWidth: 600 }}
    >
      <text x="8" y="22" fontSize="12" fill="currentColor">
        Who runs the code decides whether you owe a tool_result. Three buckets, and only one needs nothing.
      </text>
      {buckets.map((b) => (
        <g key={b.name}>
          <rect x="8" y={b.y} width="664" height="56" fill="none" stroke={b.colour} strokeWidth="2" />
          <text x="22" y={b.y + 22} fontSize="12" fill={b.colour}>
            {b.name}
          </text>
          <text x="22" y={b.y + 40} fontSize="11" fill="currentColor">
            {b.who}
          </text>
          <text x="380" y={b.y + 32} fontSize="11" fontFamily={MONO} fill="currentColor">
            {b.res}
          </text>
        </g>
      ))}
      <text x="22" y="100" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        stop_reason: &quot;tool_use&quot;
      </text>
      <text x="22" y="166" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        bash · text_editor · computer · browser
      </text>
      <text x="22" y="232" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        web_search · web_fetch · code_execution · tool_search &rarr; server_tool_use blocks
      </text>
      <text x="8" y="262" fontSize="11" fontFamily={MONO} fill="var(--code)">
        hit the server-side iteration cap &rarr; stop_reason: &quot;pause_turn&quot; &mdash; resend the conversation to continue
      </text>
      <text x="8" y="282" fontSize="11" fontFamily={MONO} fill="var(--code)">
        a MIXED turn returns stop_reason &quot;tool_use&quot;: send your client tool_results, keep the tools array
      </text>
    </svg>
  );
}

export function McpRoles() {
  return (
    <svg
      viewBox="0 0 680 310"
      role="img"
      aria-label="The MCP host, client and server roles, the three primitives and who controls each, and the two transports."
      style={{ minWidth: 600 }}
    >
      <Markers id="mr" />
      <rect x="8" y="34" width="150" height="60" fill="none" stroke="currentColor" />
      <text x="20" y="54" fontSize="12" fill="currentColor">
        Host
      </text>
      <text x="20" y="72" fontSize="10" fill="var(--muted)">
        the application — consent,
      </text>
      <text x="20" y="86" fontSize="10" fill="var(--muted)">
        security, the LLM
      </text>
      <path d="M160 64 L190 64" stroke="currentColor" markerEnd="url(#mr-ar)" />
      <rect x="192" y="34" width="150" height="60" fill="none" stroke="currentColor" />
      <text x="204" y="54" fontSize="12" fill="currentColor">
        Client
      </text>
      <text x="204" y="72" fontSize="10" fill="var(--muted)">
        ONE connection to ONE
      </text>
      <text x="204" y="86" fontSize="10" fill="var(--muted)">
        server; isolates them
      </text>
      <path d="M344 64 L374 64" stroke="currentColor" markerEnd="url(#mr-ar)" />
      <rect x="376" y="34" width="150" height="60" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="388" y="54" fontSize="12" fill="var(--model)">
        Server
      </text>
      <text x="388" y="72" fontSize="10" fill="var(--muted)">
        exposes tools, resources
      </text>
      <text x="388" y="86" fontSize="10" fill="var(--muted)">
        and prompts
      </text>
      <text x="538" y="58" fontSize="10" fontFamily={MONO} fill="var(--flag)">
        the full conversation
      </text>
      <text x="538" y="72" fontSize="10" fontFamily={MONO} fill="var(--flag)">
        stays with the HOST
      </text>
      <text x="538" y="86" fontSize="10" fontFamily={MONO} fill="var(--flag)">
        — servers see neither it
      </text>
      <text x="538" y="100" fontSize="10" fontFamily={MONO} fill="var(--flag)">
        nor each other
      </text>

      {[
        { y: 122, k: "Tools", who: "MODEL-controlled", m: "tools/list → tools/call", colour: "var(--model)" },
        { y: 172, k: "Resources", who: "APPLICATION-controlled", m: "resources/list → resources/read", colour: "var(--code)" },
        { y: 222, k: "Prompts", who: "USER-controlled", m: "prompts/list → prompts/get", colour: "currentColor" },
      ].map((p) => (
        <g key={p.k}>
          <rect x="8" y={p.y} width="518" height="40" fill="none" stroke={p.colour} />
          <text x="22" y={p.y + 25} fontSize="12" fill={p.colour}>
            {p.k}
          </text>
          <text x="120" y={p.y + 25} fontSize="11" fontFamily={MONO} fill="currentColor">
            {p.who}
          </text>
          <text x="310" y={p.y + 25} fontSize="11" fontFamily={MONO} fill="var(--muted)">
            {p.m}
          </text>
        </g>
      ))}
      <text x="538" y="140" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        stdio &mdash; local,
      </text>
      <text x="538" y="154" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        a child process.
      </text>
      <text x="538" y="172" fontSize="10" fontFamily={MONO} fill="var(--flag)">
        stdout IS the protocol
      </text>
      <text x="538" y="186" fontSize="10" fontFamily={MONO} fill="var(--flag)">
        &mdash; log to stderr
      </text>
      <text x="538" y="212" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        Streamable HTTP
      </text>
      <text x="538" y="226" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        &mdash; remote, one POST
      </text>
      <text x="538" y="240" fontSize="10" fontFamily={MONO} fill="var(--muted)">
        endpoint, JSON or SSE
      </text>
      <text x="8" y="286" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        &times; implementing a handler is not enough &mdash; the server must DECLARE the capability
      </text>
      <text x="8" y="306" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        a parameterless tool still needs a valid inputSchema: &#123;&quot;type&quot;:&quot;object&quot;, &quot;additionalProperties&quot;:false&#125;, never null
      </text>
    </svg>
  );
}

export function SkillLoading() {
  return (
    <svg
      viewBox="0 0 680 250"
      role="img"
      aria-label="Skills load progressively: only name and description at startup, the full SKILL.md once triggered, and bundled files only as needed."
      style={{ minWidth: 600 }}
    >
      <Markers id="sl2" />
      <text x="8" y="22" fontSize="12" fill="currentColor">
        A Skill loads in stages, which is why having many installed costs almost nothing.
      </text>
      <rect x="8" y="42" width="210" height="76" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="20" y="62" fontSize="11" fontFamily={MONO} fill="var(--model)">
        level 1 — always loaded
      </text>
      <text x="20" y="82" fontSize="11" fill="currentColor">
        name + description only
      </text>
      <text x="20" y="102" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        ~100 tokens per skill
      </text>
      <path d="M220 80 L250 80" stroke="currentColor" markerEnd="url(#sl2-ar)" />
      <rect x="252" y="42" width="196" height="76" fill="none" stroke="var(--code)" />
      <text x="264" y="62" fontSize="11" fontFamily={MONO} fill="var(--code)">
        level 2 — on trigger
      </text>
      <text x="264" y="82" fontSize="11" fill="currentColor">
        the full SKILL.md body
      </text>
      <text x="264" y="102" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        /name, or a description match
      </text>
      <path d="M450 80 L480 80" stroke="currentColor" markerEnd="url(#sl2-ar)" />
      <rect x="482" y="42" width="190" height="76" fill="none" stroke="currentColor" />
      <text x="494" y="62" fontSize="11" fontFamily={MONO} fill="currentColor">
        level 3 — as needed
      </text>
      <text x="494" y="82" fontSize="11" fill="currentColor">
        bundled files and scripts
      </text>
      <text x="494" y="102" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        script OUTPUT, never its code
      </text>
      <rect x="8" y="138" width="664" height="52" fill="none" stroke="var(--rule)" />
      <text x="22" y="158" fontSize="11" fontFamily={MONO} fill="var(--model)">
        description
      </text>
      <text x="120" y="158" fontSize="11" fill="currentColor">
        is the field Claude matches to decide whether to load the skill &mdash; state WHAT and WHEN
      </text>
      <text x="22" y="178" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        name &le; 64 chars, lowercase/numbers/hyphens &middot; description &le; 1024 chars
      </text>
      <text x="8" y="214" fontSize="11" fontFamily={MONO} fill="var(--code)">
        MCP connects you to an external system. A Skill teaches a procedure. They are complementary, not rivals.
      </text>
      <text x="8" y="236" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        &times; a repeated procedure does not belong in CLAUDE.md &mdash; CLAUDE.md is for always-on conventions
      </text>
    </svg>
  );
}

/* ------------------------------------------------- domain 7 — the deep dive */

export function HookEventMap() {
  const canBlock = [
    "PreToolUse — cancels the tool call",
    "UserPromptSubmit — blocks the prompt before Claude sees it",
    "UserPromptExpansion — blocks the expansion",
    "PreModelSwitch — vetoes the model switch",
    "ConfigChange — prevents the change (not policy_settings)",
    "Stop — carries on instead of stopping",
  ];
  const cannot = [
    "PostToolUse — the tool already ran",
    "PostToolUseFailure — it already failed",
    "PermissionRequest — exit 2 is IGNORED here",
  ];
  return (
    <svg
      viewBox="0 0 680 320"
      role="img"
      aria-label="Which hook events can block an action and which cannot, with the command-handler exit codes."
      style={{ minWidth: 600 }}
    >
      <text x="8" y="22" fontSize="12" fill="currentColor">
        The only question that matters: can this event still STOP the thing?
      </text>
      <rect x="8" y="38" width="340" height="156" fill="none" stroke="var(--model)" strokeWidth="2" />
      <text x="22" y="58" fontSize="12" fill="var(--model)">
        can block &mdash; exit code 2
      </text>
      {canBlock.map((s, i) => (
        <text key={s} x="22" y={80 + i * 18} fontSize="10" fontFamily={MONO} fill="currentColor">
          {s}
        </text>
      ))}
      <rect x="360" y="38" width="312" height="156" fill="none" stroke="var(--flag)" strokeWidth="2" />
      <text x="374" y="58" fontSize="12" fill="var(--flag)">
        cannot block
      </text>
      {cannot.map((s, i) => (
        <text key={s} x="374" y={80 + i * 18} fontSize="10" fontFamily={MONO} fill="currentColor">
          {s}
        </text>
      ))}
      <text x="374" y="146" fontSize="10" fill="var(--muted)">
        PostToolUse&rsquo;s exit 2 only shows stderr to Claude.
      </text>
      <text x="374" y="162" fontSize="10" fill="var(--muted)">
        PermissionRequest must deny through a
      </text>
      <text x="374" y="178" fontSize="10" fill="var(--muted)">
        decision object in its JSON output.
      </text>

      <text x="8" y="218" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        command handler exit codes:
      </text>
      <text x="22" y="236" fontSize="11" fontFamily={MONO} fill="var(--model)">
        0 &mdash; success, stdout parsed as a JSON decision object
      </text>
      <text x="22" y="252" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        2 &mdash; blocking error, stderr surfaced to Claude, the call is blocked
      </text>
      <text x="22" y="268" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        any other non-zero &mdash; non-blocking error, execution continues
      </text>
      <text x="8" y="296" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        matchers: * = everything · Edit|Write = EXACT names, not a regex · ^Notebook and mcp__memory__.* ARE regexes
      </text>
      <text x="8" y="314" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        pipeline: event fires &rarr; matcher checks the tool name &rarr; the if condition filters arguments &rarr; handler runs
      </text>
    </svg>
  );
}

export function KeyLifecycle() {
  return (
    <svg
      viewBox="0 0 680 300"
      role="img"
      aria-label="API key types and what ends them, the rotation order, and the difference between disabling and deleting a key."
      style={{ minWidth: 600 }}
    >
      <Markers id="kl" />
      {[
        { y: 40, k: "personal key", v: "acts as the person — dies when they lose org access", c: "var(--code)" },
        { y: 86, k: "service account key", v: "acts as a managed identity — lives while the account does", c: "var(--model)" },
        { y: 132, k: "legacy workspace key", v: "belongs to the WORKSPACE — survives its creator leaving", c: "var(--flag)" },
      ].map((r) => (
        <g key={r.k}>
          <rect x="8" y={r.y} width="400" height="38" fill="none" stroke={r.c} />
          <text x="22" y={r.y + 23} fontSize="12" fill={r.c}>
            {r.k}
          </text>
          <text x="170" y={r.y + 23} fontSize="10" fill="currentColor">
            {r.v}
          </text>
        </g>
      ))}
      <text x="420" y="56" fontSize="11" fontFamily={MONO} fill="var(--muted)">
        admin key: sk-ant-admin01-&hellip;
      </text>
      <text x="420" y="72" fontSize="10" fill="currentColor">
        manages the ORG, not models.
      </text>
      <text x="420" y="88" fontSize="10" fill="currentColor">
        One org per key.
      </text>
      <text x="420" y="112" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        401 = unknown / archived / expired
      </text>
      <text x="420" y="128" fontSize="10" fill="currentColor">
        &rarr; make a NEW key, you cannot extend one
      </text>
      <text x="420" y="148" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        403 = authenticated, not permitted
      </text>
      <text x="420" y="164" fontSize="10" fill="currentColor">
        &rarr; scopes are fixed at creation
      </text>

      <text x="8" y="196" fontSize="12" fill="currentColor">
        Rotation, in this order &mdash; the old key dies LAST:
      </text>
      {["create the new key", "deploy it everywhere", "confirm requests succeed", "delete the old key"].map((s, i) => (
        <g key={s}>
          <rect x={8 + i * 168} y="206" width="150" height="34" fill="none" stroke="var(--model)" />
          <text x={20 + i * 168} y="228" fontSize="11" fill="currentColor">
            {s}
          </text>
          {i < 3 && (
            <path d={`M${160 + i * 168} 223 L${174 + i * 168} 223`} stroke="var(--model)" markerEnd="url(#kl-arm)" />
          )}
        </g>
      ))}
      <text x="8" y="266" fontSize="11" fontFamily={MONO} fill="var(--code)">
        disable = reversible (re-enable it) &nbsp;·&nbsp; delete = permanent, archived on record
      </text>
      <text x="8" y="286" fontSize="11" fontFamily={MONO} fill="var(--flag)">
        leaked? revoke FIRST, then replace, store in a secrets manager, and watch for unauthorised use
      </text>
    </svg>
  );
}
