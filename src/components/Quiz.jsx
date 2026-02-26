import { useState } from 'react';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function Quiz({ questions, chapterId, onComplete }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = Object.keys(answers).length === questions.length;
  const score = Object.entries(answers).reduce(
    (acc, [idx, ans]) => acc + (ans === questions[idx].correctIndex ? 1 : 0),
    0
  );

  const handleSelect = (qIdx, optIdx) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    onComplete(score, questions.length);
  };

  return (
    <div>
      {questions.map((q, qIdx) => {
        const selected = answers[qIdx];
        const hasAnswered = selected !== undefined;

        return (
          <div key={qIdx} className="mb-10 last:mb-0">
            {/* Question label */}
            <span className="inline-block text-gold text-[11px] font-mono tracking-widest uppercase mb-3">
              Question {qIdx + 1}
            </span>

            {/* Question text */}
            <p className="text-text-primary text-[18px] font-semibold leading-snug mb-4 font-heading">
              {q.question}
            </p>

            {/* 2x2 answer grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.options.map((opt, optIdx) => {
                const isSelected = selected === optIdx;
                const isCorrect = optIdx === q.correctIndex;

                let cardClasses =
                  'flex items-start gap-3 text-left px-4 py-4 rounded-lg border transition-all duration-200 ';

                if (!hasAnswered) {
                  cardClasses += isSelected
                    ? 'border-gold bg-gold/10 '
                    : 'border-dark-border bg-dark-card hover:border-gold/40 hover:bg-dark-hover cursor-pointer ';
                } else if (isCorrect) {
                  cardClasses +=
                    'border-correct bg-correct/10 ';
                } else if (isSelected && !isCorrect) {
                  cardClasses +=
                    'border-incorrect bg-incorrect/10 ';
                } else {
                  cardClasses +=
                    'border-dark-border bg-dark-card opacity-50 ';
                }

                // Letter badge classes
                let badgeClasses =
                  'flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold font-mono ';

                if (!hasAnswered) {
                  badgeClasses += isSelected
                    ? 'bg-gold text-dark-bg '
                    : 'bg-dark-border text-text-dim ';
                } else if (isCorrect) {
                  badgeClasses += 'bg-correct text-white ';
                } else if (isSelected && !isCorrect) {
                  badgeClasses += 'bg-incorrect text-white ';
                } else {
                  badgeClasses += 'bg-dark-border text-text-dim ';
                }

                // Answer text classes
                let textClasses = 'text-[14px] leading-snug font-body pt-0.5 ';
                if (!hasAnswered) {
                  textClasses += 'text-text-primary ';
                } else if (isCorrect) {
                  textClasses += 'text-correct-light ';
                } else if (isSelected && !isCorrect) {
                  textClasses += 'text-incorrect-light ';
                } else {
                  textClasses += 'text-text-dim ';
                }

                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelect(qIdx, optIdx)}
                    disabled={hasAnswered}
                    className={cardClasses}
                  >
                    <span className={badgeClasses}>
                      {LETTERS[optIdx]}
                    </span>
                    <span className={textClasses}>{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Explanation after answering */}
            {hasAnswered && (
              <div className="mt-4 px-5 py-4 bg-dark-surface rounded-lg border border-dark-border">
                <p className="text-text-secondary text-[13px] leading-relaxed font-body">
                  {q.explanation}
                </p>
              </div>
            )}
          </div>
        );
      })}

      {/* Submit button */}
      {!submitted && allAnswered && (
        <button
          onClick={handleSubmit}
          className="w-full py-4 bg-gold text-dark-bg font-bold text-sm rounded-lg hover:bg-gold-bright transition-colors duration-200 font-heading tracking-wide"
        >
          SUBMIT &amp; COMPLETE CHAPTER
        </button>
      )}

      {/* Score card */}
      {submitted && (
        <div className="text-center py-8 border border-gold/30 rounded-lg bg-gold/5">
          <p className="text-gold text-4xl font-bold font-heading mb-2">
            {score}/{questions.length}
          </p>
          <p className="text-text-secondary text-xs tracking-widest font-mono uppercase">
            CHAPTER COMPLETE
          </p>
        </div>
      )}
    </div>
  );
}
