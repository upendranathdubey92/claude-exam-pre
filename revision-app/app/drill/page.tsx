import { DOMAINS, allDrills } from "@/lib/exam";
import Drill, { type Item } from "@/components/Drill";
import { Bi } from "@/components/Hing";

export const metadata = { title: "Drill — CCDV-F v1.1" };

export default function DrillPage() {
  const items: Item[] = allDrills().map((d) => ({
    q: d.q,
    a: d.a,
    domain: d.domain.num,
    domainName: d.domain.name,
    sub: `${d.sub.id} ${d.sub.title}`,
  }));

  return (
    <>
      <p className="eyebrow">Self-test</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold">Drill</h1>
      <Bi
        hi={
          <>
            Saare 24 subdomains ke sawaal, shuffle karke. Pehle dimaag me jawab socho, phir reveal karo. Har
            sawaal 1 min 43 s se kam me — asli exam ki yahi speed hai.
          </>
        }
      >
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Every question from all 24 subdomains, shuffled. Answer in your head first, then reveal. Aim for
          under 1 min 43 s each — that is the real exam pace.
        </p>
      </Bi>

      <div className="mt-8">
        <Drill items={items} domains={DOMAINS.map((d) => ({ num: d.num, name: d.name }))} />
      </div>
    </>
  );
}
