/**
 * Bilingual row: English on the left, Hinglish on the right, both always visible.
 * There is no toggle — the two languages sit side by side so you can read across.
 * On a narrow screen the columns stack, English first.
 */
// One English line with its own Hinglish line beside it; English only when hi is missing.
export function Pair({
  hi,
  children,
  className = "",
}: {
  hi?: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (!hi) return <div className={className}>{children}</div>;
  return (
    <div className={`bi pair grid gap-x-7 gap-y-1 md:grid-cols-2 ${className}`}>
      <div className="bi-en">{children}</div>
      <div className="hing bi-hi border-l-2 border-warm/40 pl-3.5 text-[15px] not-italic text-muted">{hi}</div>
    </div>
  );
}

// Column labels shown once above a run of Pair rows (desktop only).
export function PairHead() {
  return (
    <div className="pair-head mt-4 hidden gap-x-7 md:grid md:grid-cols-2">
      <span className="eyebrow">English</span>
      <span className="eyebrow pl-4">Hinglish</span>
    </div>
  );
}

export function Bi({
  hi,
  children,
  className = "",
}: {
  hi: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`bi mt-4 grid gap-x-7 gap-y-3 md:grid-cols-2 ${className}`}>
      {/* drop the first child's top margin so both columns start on the same line */}
      <div className="bi-en [&>*:first-child]:mt-0">{children}</div>
      <div className="hing bi-hi border-l-2 border-warm/40 pl-3.5 text-[15px] text-muted">
        <span className="eyebrow mb-1 block">Hinglish</span>
        {hi}
      </div>
    </div>
  );
}
