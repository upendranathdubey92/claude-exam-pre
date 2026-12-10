import { CHEAT } from "@/lib/plan";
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
    </>
  );
}
