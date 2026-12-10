import { CHEAT } from "@/lib/plan";
import { ELIMINATION, GLOBAL_TRAPS, NUMBERS, PICKER, SYMPTOMS } from "@/lib/cheat-extra";
import { Bi } from "@/components/Hing";

export const metadata = { title: "Cheat sheet — CCDV-F v1.1" };

export default function Cheat() {
  return (
    <>
      <p className="eyebrow">Final read — nothing new after this</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold">Cheat sheet</h1>
      <Bi
        hi={
          <>
            Wo facts jo seedha poochhe jaate hain, ek hi page par. Raat ko do baar aur subah ek baar padho. Iske
            baad kuch aur mat kholo.
          </>
        }
      >
        <p className="mt-4 max-w-2xl text-lg text-muted">
          The facts that are asked directly, in one page. Read it twice the night before and once in the
          morning. Do not open anything else after this.
        </p>
      </Bi>

      <div className="mt-9 space-y-8">
        {CHEAT.map((g) => (
          <section key={g.title}>
            <h2 className="font-serif text-xl font-semibold">{g.title}</h2>
            <dl className="mt-3 divide-y divide-rule rounded border border-rule bg-surface">
              {g.rows.map((r) => (
                <div key={r.k} className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-4">
                  <dt className="mono text-[13px] text-accent">{r.k}</dt>
                  <dd className="text-[15px]">{r.v}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <section className="cheat-extra mt-12">
        <h2 className="font-serif text-xl font-semibold">Numbers to memorise</h2>
        <p className="mt-1 text-sm text-muted">
          VOLATILE means the number moves. The exam tests the mechanism, not this week&apos;s price or lineup.
        </p>
        <div className="mt-3 overflow-x-auto rounded border border-rule bg-surface">
          <table className="w-full border-collapse text-[14px]">
            <thead>
              <tr className="text-left">
                <th className="eyebrow border-b border-rule px-3 py-2">Topic</th>
                <th className="eyebrow border-b border-rule px-3 py-2">Fact</th>
                <th className="eyebrow border-b border-rule px-3 py-2">Label</th>
              </tr>
            </thead>
            <tbody>
              {NUMBERS.map((n) => (
                <tr key={n.topic} className="border-b border-rule last:border-0 align-top">
                  <td className="px-3 py-2 font-medium">{n.topic}</td>
                  <td className="px-3 py-2">{n.fact}</td>
                  <td className="mono px-3 py-2 text-[11px] text-muted">{n.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="cheat-extra mt-10">
        <h2 className="font-serif text-xl font-semibold">If the stem says this, reach for that</h2>
        <div className="mt-3 overflow-x-auto rounded border border-rule bg-surface">
          <table className="w-full border-collapse text-[14px]">
            <thead>
              <tr className="text-left">
                <th className="eyebrow border-b border-rule px-3 py-2">If the stem says…</th>
                <th className="eyebrow border-b border-rule px-3 py-2">Reach for</th>
                <th className="eyebrow border-b border-rule px-3 py-2">Subdomain</th>
              </tr>
            </thead>
            <tbody>
              {PICKER.map((p) => (
                <tr key={p.stem} className="border-b border-rule last:border-0 align-top">
                  <td className="px-3 py-2">{p.stem}</td>
                  <td className="px-3 py-2 font-medium text-accent">{p.use}</td>
                  <td className="mono px-3 py-2 text-[12px] text-muted">{p.sub}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="cheat-extra mt-10">
        <h2 className="font-serif text-xl font-semibold">Symptom, cause, fix</h2>
        <div className="mt-3 overflow-x-auto rounded border border-rule bg-surface">
          <table className="w-full border-collapse text-[14px]">
            <thead>
              <tr className="text-left">
                <th className="eyebrow border-b border-rule px-3 py-2">Symptom</th>
                <th className="eyebrow border-b border-rule px-3 py-2">Cause</th>
                <th className="eyebrow border-b border-rule px-3 py-2">Fix</th>
              </tr>
            </thead>
            <tbody>
              {SYMPTOMS.map((x) => (
                <tr key={x.symptom} className="border-b border-rule last:border-0 align-top">
                  <td className="px-3 py-2 font-medium">{x.symptom}</td>
                  <td className="px-3 py-2">{x.cause}</td>
                  <td className="px-3 py-2">{x.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="cheat-extra mt-10">
        <h2 className="font-serif text-xl font-semibold">The {GLOBAL_TRAPS.length} global traps</h2>
        <ol className="mt-3 list-decimal space-y-2 rounded border border-rule bg-surface py-3 pl-9 pr-4 text-[15px]">
          {GLOBAL_TRAPS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
        <h3 className="mt-6 font-serif text-lg font-semibold">Elimination routine</h3>
        <ol className="mt-2 list-decimal space-y-1.5 pl-6 text-[15px]">
          {ELIMINATION.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ol>
      </section>
    </>
  );
}
