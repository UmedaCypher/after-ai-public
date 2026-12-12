'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { QuizQuestion } from '@/lib/courses';
import { useProgress } from './useProgress';

export function Quiz({ course, module, questions, nextHref, nextLabel }: {
  course: string; module: string; questions: QuizQuestion[]; nextHref: string; nextLabel: string;
}) {
  const { done, markDone } = useProgress(course);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);

  const score = questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
  const allAnswered = Object.keys(answers).length === questions.length;
  const passed = checked && score >= Math.ceil(questions.length * 0.66);
  const alreadyDone = done.includes(module);

  function check() {
    setChecked(true);
    if (score >= Math.ceil(questions.length * 0.66)) markDone(module, Math.round((score / questions.length) * 100));
  }

  function retry() {
    setAnswers({});
    setChecked(false);
  }

  return (
    <section aria-labelledby="quiz-title" className="mt-16 rounded-3xl border border-line bg-white p-6 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="quiz-title" className="text-[1.625rem] leading-tight">Vérifiez vos acquis</h2>
        {alreadyDone && !checked && <span className="chip !border-blue-ice !bg-blue-soft !text-blue-deep">Module validé</span>}
      </div>
      <p className="mt-2 text-base text-ink-2">{questions.length} questions. Il faut {Math.ceil(questions.length * 0.66)} bonnes réponses pour valider le module.</p>

      <ol className="mt-8 space-y-8">
        {questions.map((q, i) => (
          <li key={i}>
            <fieldset disabled={checked}>
              <legend className="text-base font-semibold text-ink"><span className="mr-2 font-mono text-[13px] text-blue">{String(i + 1).padStart(2, '0')}</span>{q.q}</legend>
              <div className="mt-4 grid gap-2">
                {q.options.map((o, j) => {
                  const selected = answers[i] === j;
                  const isRight = checked && j === q.answer;
                  const isWrong = checked && selected && j !== q.answer;
                  return (
                    <label key={j} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[15px] transition-colors
                      ${isRight ? 'border-blue bg-blue-soft text-ink' : isWrong ? 'border-[#e8b4ae] bg-[#fdf3f2] text-ink' : selected ? 'border-ink bg-steel-50 text-ink' : 'border-line text-ink-2 hover:border-line-strong'}`}>
                      <input type="radio" name={`q${i}`} className="h-4 w-4 shrink-0 accent-ink" checked={selected} onChange={() => setAnswers((a) => ({ ...a, [i]: j }))} />
                      <span>{o}</span>
                    </label>
                  );
                })}
              </div>
              {checked && (
                <p className={`mt-3 text-[15px] ${answers[i] === q.answer ? 'text-blue-deep' : 'text-[#b8322a]'}`}>
                  {answers[i] === q.answer ? 'Bonne réponse. ' : 'Pas tout à fait. '}<span className="text-ink-2">{q.explain}</span>
                </p>
              )}
            </fieldset>
          </li>
        ))}
      </ol>

      <div className="mt-10 border-t border-line pt-6" aria-live="polite">
        {!checked ? (
          <button type="button" onClick={check} disabled={!allAnswered} className="btn-primary disabled:cursor-not-allowed disabled:opacity-40">
            Valider mes réponses
          </button>
        ) : passed ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-base"><strong className="font-semibold">{score} sur {questions.length}.</strong> Module validé, bravo.</p>
            <Link href={nextHref} className="btn-primary">{nextLabel} <span aria-hidden="true">→</span></Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-base"><strong className="font-semibold">{score} sur {questions.length}.</strong> Relisez les explications, puis réessayez.</p>
            <button type="button" onClick={retry} className="btn-secondary">Réessayer</button>
          </div>
        )}
      </div>
    </section>
  );
}
