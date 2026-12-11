import { QUIZ } from "@/lib/quiz";
import Quiz from "@/components/Quiz";
import QuizTabs from "@/components/QuizTabs";
import { Bi } from "@/components/Hing";

export const metadata = { title: "Quiz — CCDV-F v1.1" };

export default function QuizPage() {
  return (
    <>
      <QuizTabs on="/quiz" />
      <p className="eyebrow">Practice quiz · {QUIZ.length} questions</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold">Quiz</h1>
      <Bi
        hi={
          <>
            Saare 8 domains ke scenario questions, exam jaise options ke saath. Answer chuno aur turant dekho sahi
            hai ya galat — explanation aur baaki options kyun galat hain, dono ke saath. &quot;Choose two&quot; wale
            sawaalon me do answer chahiye. Progress isi browser me save hota hai.
          </>
        }
      >
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Scenario questions across all 8 domains, with exam-style options. Pick an answer and see straight away
          whether it is right, with the explanation and why the other options fall short. Questions marked
          &quot;Choose two&quot; need two answers. Your progress is saved in this browser.
        </p>
      </Bi>

      <div className="mt-8">
        {QUIZ.length ? (
          <Quiz bank={QUIZ} storeKey="ccdvf11.quiz.v1" group="domains" />
        ) : (
          <p className="text-muted">The quiz questions are kept local and are not part of this build.</p>
        )}
      </div>

      <p className="mt-10 text-xs text-muted">
        Based on Matthew Purcell&apos;s community practice set (CC BY-NC 4.0), not official Anthropic exam content.
      </p>
    </>
  );
}
