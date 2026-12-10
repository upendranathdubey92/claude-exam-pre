import { BY_WEIGHT } from "@/lib/exam";

const MONO = "var(--font-plex-mono), ui-monospace, monospace";

export default function WeightChart({ highlight }: { highlight?: string }) {
  const rows = BY_WEIGHT;
  const left = 214;
  const scale = 10; // px per percentage point
  const top = 38;
  const step = 36;
  const height = top + rows.length * step + 46;

  return (
    <div className="figwrap border border-rule bg-surface p-4">
      <svg
        viewBox={`0 0 640 ${height}`}
        role="img"
        aria-label="Exam domain weights, largest first: Applications and Integration 33.1 percent, Model Selection and Optimization 16.8, Agents and Workflows 14.7, Prompt and Context Engineering 11.0, Tools and MCPs 10.6, Security and Safety 8.1, Claude Code 3.1, Eval Testing and Debugging 2.6."
        style={{ minWidth: 560 }}
      >
        {[0, 10, 20, 30].map((t) => (
          <g key={t}>
            <line
              x1={left + t * scale}
              y1={top - 8}
              x2={left + t * scale}
              y2={top + rows.length * step - 8}
              stroke="var(--rule)"
              strokeDasharray={t === 0 ? undefined : "3 4"}
            />
            <text
              x={left + t * scale}
              y={top - 16}
              textAnchor="middle"
              fontSize="10"
              fontFamily={MONO}
              fill="var(--muted)"
            >
              {t}%
            </text>
          </g>
        ))}
        {rows.map((d, i) => {
          const y = top + i * step;
          const on = highlight === d.slug;
          return (
            <g key={d.slug}>
              <text x={left - 10} y={y + 15} textAnchor="end" fontSize="12" fill="currentColor">
                {d.name}
              </text>
              <rect
                x={left}
                y={y}
                width={d.weight * scale}
                height="20"
                fill={on ? "var(--code)" : "var(--model)"}
              />
              <text
                x={left + d.weight * scale + 8}
                y={y + 15}
                fontSize="11"
                fontFamily={MONO}
                fill="currentColor"
              >
                {d.weight}%
              </text>
            </g>
          );
        })}
        <line
          x1={left}
          y1={top + rows.length * step - 8}
          x2={600}
          y2={top + rows.length * step - 8}
          stroke="var(--rule)"
        />
        <text x={left} y={top + rows.length * step + 16} fontSize="11" fontFamily={MONO} fill="var(--muted)">
          ≈ {rows.map((r) => r.items).join(" · ")} of the 53 scored items
        </text>
        {highlight ? (
          <text x={left} y={top + rows.length * step + 34} fontSize="11" fontFamily={MONO} fill="var(--code)">
            orange = this domain
          </text>
        ) : (
          <text x={left} y={top + rows.length * step + 34} fontSize="11" fontFamily={MONO} fill="var(--muted)">
            the top three are two-thirds of the exam
          </text>
        )}
      </svg>
    </div>
  );
}
