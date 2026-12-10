import Link from "next/link";
import { SIMPLE } from "@/lib/simple";

export const metadata = { title: "Simple language — CCDV-F Prep" };

export default function SimplePage() {
  const cards = [...SIMPLE].sort((a, b) => b.weight - a.weight);

  return (
    <div className="flex flex-col gap-14">
      <header className="flex flex-col gap-4">
        <div className="eyebrow">The hard ideas, in short sentences</div>
        <h1 className="text-4xl font-semibold leading-tight">
          Simple language &mdash; {cards.length} ideas worth the marks
        </h1>
        <p className="max-w-[62ch] text-lg text-muted">
          Every card says the same thing twice: plain English first, Hinglish second. Technical terms stay in
          English in both, because those exact words appear on the paper.
        </p>
        <p className="max-w-[62ch] text-lg text-muted">
          Har card ek hi baat do baar kehta hai: pehle saral English, phir Hinglish. Technical terms dono me
          English hi rahenge, kyunki exam me wahi shabd dikhenge.
        </p>
      </header>

      <nav className="flex flex-wrap gap-2">
        {cards.map((c) => (
          <a
            key={c.slug}
            href={`#${c.slug}`}
            className="mono border border-rule px-2 py-1 text-[11px] text-muted hover:border-codey hover:text-ink"
          >
            {c.lesson}
          </a>
        ))}
      </nav>

      <section className="flex flex-col gap-12">
        {cards.map((c) => (
          <article key={c.slug} id={c.slug} className="flex scroll-mt-6 flex-col gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="mono border border-rule px-2 py-[2px] text-[11px] text-codey">
                  Lesson {c.lesson}
                </span>
                <Link
                  href={`/domains/${c.domainSlug}`}
                  className="mono text-[11px] uppercase tracking-wider text-muted hover:text-ink"
                >
                  {c.domain}
                </Link>
                <span className="mono text-[11px] text-muted">{c.weight}% of the exam</span>
              </div>
              <h2 className="text-2xl font-semibold">{c.title}</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-3 border-l-2 border-modely pl-4">
                <div className="eyebrow">Simple English</div>
                {c.en.map((p, i) => (
                  <p key={i} className="max-w-[60ch] text-[15px]">
                    {p}
                  </p>
                ))}
              </div>
              <div className="flex flex-col gap-3 border-l-2 border-codey pl-4">
                <div className="eyebrow">Hinglish</div>
                {c.hg.map((p, i) => (
                  <p key={i} className="max-w-[60ch] text-[15px]">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <details className="max-w-[72ch] border border-rule bg-surface p-4 [&_summary]:cursor-pointer">
              <summary className="text-[15px] font-medium">
                <span className="mono mr-2 text-[11px] uppercase tracking-wider text-muted">exam asks</span>
                {c.exam.q}
              </summary>
              <p className="mt-3 text-sm text-modely">{c.exam.a}</p>
            </details>

            <div className="max-w-[72ch] bg-raised p-4">
              <p className="text-[15px] font-medium">{c.hook.en}</p>
              <p className="mt-1 text-[15px] text-muted">{c.hook.hg}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
