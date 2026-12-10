import { DOMAINS, EXAM } from "@/lib/exam";

const SUB_COUNT = DOMAINS.flatMap((d) => d.subs).length;
import { Bi } from "@/components/Hing";
import { PrepTracker } from "@/components/PrepTracker";
import { STEPS } from "@/lib/prep";

export const metadata = { title: "Prep tracker — CCDV-F v1.1" };

const GUIDE_URL =
  "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf";

const METHOD = [
  {
    en: (
      <>
        <strong>Download the official updated exam guide.</strong> It is the only source that is
        definitely right about weights and objectives. Everything else, this app included, is a
        reading of it.
      </>
    ),
    hi: "Official updated exam guide download karo. Weights aur objectives ke liye yahi ek sahi source hai. Baaki sab, ye app bhi, usi ka padha hua roop hai.",
  },
  {
    en: (
      <>
        <strong>Attach it to a Claude chat.</strong> Give Claude the guide itself, not a summary of
        it, so the material it writes is anchored to the real objectives.
      </>
    ),
    hi: "Us guide ko Claude chat me attach karo — summary nahi, poori file. Tabhi jo material banega wo asli objectives par tika hoga.",
  },
  {
    en: (
      <>
        <strong>Ask for study material one subdomain at a time.</strong> Domain by domain, not the
        whole paper at once. There are {SUB_COUNT} subdomains, so this is {SUB_COUNT} asks.
      </>
    ),
    hi: `Ek baar me ek subdomain ka material maango, poora paper ek saath nahi. ${SUB_COUNT} subdomains hain, matlab ${SUB_COUNT} baar.`,
  },
  {
    en: (
      <>
        <strong>Make each ask cover the same four things:</strong> the important concepts, an
        explanation of each, a worked example, and practice questions. Those four are the columns in
        the tracker below.
      </>
    ),
    hi: "Har baar chaar cheezein maango: important concepts, unka explanation, ek worked example, aur practice questions. Neeche tracker me yahi chaar columns hain.",
  },
  {
    en: (
      <>
        <strong>Tick each box only once you have actually read and tested it.</strong> A tick means
        you could explain it with the page closed, not that Claude wrote it.
      </>
    ),
    hi: "Tick tabhi lagao jab tumne sach me padh aur test kar liya ho. Tick ka matlab hai tum page band karke samjha sakte ho — sirf Claude ne likh diya, ye nahi.",
  },
];

export default function Prep() {
  return (
    <>
      <p className="eyebrow">Preparation method &middot; your own tracker</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">Prep tracker</h1>

      <Bi
        hi="Ye wo tareeka hai jo exam ki tips me diya gaya hai, aur uske saath ek tracker taaki pata rahe kahan tak pahunche ho. Har subdomain ke liye ek taiyaar prompt bhi hai — copy karke Claude chat me guide ke saath paste kar do."
      >
        <p className="mt-4 max-w-2xl text-lg text-muted">
          The preparation method from the exam tips, with a tracker so you can see how far you have
          got. Each subdomain also has a ready-made prompt — copy it and paste it into a Claude chat
          with the guide attached.
        </p>
      </Bi>

      <section className="mt-9 rounded border border-accent/30 bg-surface p-5">
        <p className="eyebrow">The method, in five steps</p>
        <ol className="mt-3 space-y-5">
          {METHOD.map((m, i) => (
            <li key={i}>
              <Bi hi={m.hi} className="mt-0">
                <p className="flex gap-3 text-[15px]">
                  <span className="mono mt-0.5 shrink-0 text-xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{m.en}</span>
                </p>
              </Bi>
            </li>
          ))}
        </ol>
        <p className="mt-5 border-t border-rule pt-4 text-[15px]">
          <a
            href={GUIDE_URL}
            target="_blank"
            rel="noreferrer"
            className="text-accent underline underline-offset-2"
          >
            Download the official exam guide {EXAM.guide}
          </a>{" "}
          <span className="text-muted">
            — the &ldquo;Updated Dec 7&rdquo; PDF. The copy in this folder&apos;s{" "}
            <span className="mono text-xs">exam-guide/</span> is the older v1.0, which is the wrong
            paper for any sitting from 7 December 2026 onwards.
          </span>
        </p>
      </section>

      <h2 className="mt-12 font-serif text-2xl font-semibold">What each column means</h2>
      <dl className="mt-3 grid gap-3 sm:grid-cols-2">
        {STEPS.map((s) => (
          <div key={s.key} className="rounded border border-rule bg-surface px-4 py-3">
            <dt className="eyebrow">{s.label}</dt>
            <dd className="mt-1 text-[15px]">{s.hint}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-12 font-serif text-2xl font-semibold">Your progress</h2>
      <p className="mt-2 text-[15px] text-muted">
        Ticks are saved in this browser only. Click a subdomain name to tick or clear its whole row.
      </p>
      <PrepTracker />
    </>
  );
}
