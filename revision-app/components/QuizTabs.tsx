import Link from "next/link";

// Switch between the quiz sets; `on` is the href of the current one.
export default function QuizTabs({ on }: { on: string }) {
  const tabs = [
    { href: "/quiz", label: "70 Questions" },
    { href: "/quiz/35", label: "35 Questions" },
  ];
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {tabs.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          className={`rounded border px-3 py-1 text-sm ${t.href === on ? "border-accent text-accent" : "border-rule text-muted hover:text-ink"}`}
        >
          {t.label}
        </Link>
      ))}
    </div>
  );
}
