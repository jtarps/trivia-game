"use client";

import { GameState, POINTS_CORRECT, QUESTIONS_PER_GAME } from "@/lib/game";

interface GameOverProps {
  score: number;
  totalQuestions: number;
  answers: GameState["answers"];
  onPlayAgain: () => void;
  onHome: () => void;
}

export default function GameOver({ score, totalQuestions, answers, onPlayAgain, onHome }: GameOverProps) {
  const correctCount = answers.filter((a) => a.correct).length;
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const maxPossible = totalQuestions * (POINTS_CORRECT + 50); // approx max

  let grade: { label: string; color: string; message: string };
  if (percentage >= 90) {
    grade = { label: "Outstanding!", color: "text-yellow-400", message: "You're a trivia master!" };
  } else if (percentage >= 70) {
    grade = { label: "Great Job!", color: "text-green-400", message: "Impressive knowledge!" };
  } else if (percentage >= 50) {
    grade = { label: "Good Effort!", color: "text-blue-400", message: "Keep practicing!" };
  } else if (percentage >= 30) {
    grade = { label: "Nice Try!", color: "text-orange-400", message: "Room for improvement." };
  } else {
    grade = { label: "Better Luck Next Time", color: "text-red-400", message: "Try an easier difficulty!" };
  }

  return (
    <div className="max-w-lg mx-auto text-center animate-fade-in">
      <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
        <h2 className={`text-3xl font-bold mb-2 ${grade.color}`}>{grade.label}</h2>
        <p className="text-slate-400 mb-6">{grade.message}</p>

        {/* Score ring */}
        <div className="relative w-40 h-40 mx-auto mb-6">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60" cy="60" r="50"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-slate-700"
            />
            <circle
              cx="60" cy="60" r="50"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeDasharray={`${(percentage / 100) * 314} 314`}
              strokeLinecap="round"
              className={
                percentage >= 70
                  ? "text-green-500"
                  : percentage >= 50
                    ? "text-blue-500"
                    : "text-orange-500"
              }
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-white">{score}</span>
            <span className="text-xs text-slate-400">points</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div>
            <div className="text-2xl font-bold text-green-400">{correctCount}</div>
            <div className="text-xs text-slate-400">Correct</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-400">{totalQuestions - correctCount}</div>
            <div className="text-xs text-slate-400">Wrong</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-indigo-400">{percentage}%</div>
            <div className="text-xs text-slate-400">Accuracy</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onHome}
            className="flex-1 py-3 rounded-xl border border-slate-600 text-slate-300 hover:text-white hover:border-slate-500 transition-colors font-medium"
          >
            Home
          </button>
          <button
            onClick={onPlayAgain}
            className="flex-1 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors font-medium"
          >
            Play Again
          </button>
        </div>

        <a
          href="/leaderboard"
          className="inline-block mt-4 text-sm text-slate-400 hover:text-indigo-400 transition-colors"
        >
          View Leaderboard
        </a>
      </div>
    </div>
  );
}
