import { QUIZ35 } from "@/lib/quiz";
import Quiz from "@/components/Quiz";
import QuizTabs from "@/components/QuizTabs";
import { Bi } from "@/components/Hing";

export const metadata = { title: "Quiz: 35 Questions — CCDV-F v1.1" };

export default function Quiz35Page() {
  return (
    <>
      <QuizTabs on="/quiz/35" />
      <p className="eyebrow">Practice quiz · {QUIZ35.length} questions</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold">35 Questions</h1>
      <Bi
        hi={
          <>
            Scenario, &quot;select 2&quot; aur ordering questions. Har jawab ke baad clue words, answer tak pahunchne
            ka tarika, aur baaki options kyun galat hain — sab dikhega, English aur Hinglish dono me.
          </>
        }
      >
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Scenario, &quot;select 2&quot; and ordering questions. After each answer you see the clue words in the
          question, how to reach the answer, and why the other options are wrong.
        </p>
      </Bi>

      <div className="mt-8">
        {QUIZ35.length ? (
          <Quiz bank={QUIZ35} storeKey="ccdvf11.quiz35.v1" group="topics" />
        ) : (
          <p className="text-muted">These quiz questions are kept local and are not part of this build.</p>
        )}
      </div>

      <p className="mt-10 text-xs text-muted">
        Questions and explanations from RahulT&apos;s CCDF quiz study guide; Hinglish added here. Not official Anthropic exam content.
      </p>
    </>
  );
}
