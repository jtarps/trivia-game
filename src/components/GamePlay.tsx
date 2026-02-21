"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  QuestionData,
  GameState,
  Difficulty,
  calculateScore,
  getVisitorId,
  getPlayerName,
  TIME_PER_QUESTION,
  QUESTIONS_PER_GAME,
} from "@/lib/game";
import Timer from "./Timer";
import ProgressBar from "./ProgressBar";

interface GamePlayProps {
  category: string;
  categoryName: string;
  difficulty: Difficulty;
  onFinish: (score: number, total: number, answers: GameState["answers"]) => void;
  onQuit: () => void;
}

export default function GamePlay({
  category,
  categoryName,
  difficulty,
  onFinish,
  onQuit,
}: GamePlayProps) {
  const [state, setState] = useState<GameState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [scorePopKey, setScorePopKey] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch questions
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          `/api/questions?category=${category}&difficulty=${difficulty}&limit=${QUESTIONS_PER_GAME}`
        );
        if (!res.ok) throw new Error("Failed to load questions");
        const questions: QuestionData[] = await res.json();

        if (questions.length === 0) {
          setError("No questions found for this category and difficulty.");
          return;
        }

        setState({
          questions,
          currentIndex: 0,
          score: 0,
          streak: 0,
          answers: [],
          category,
          difficulty,
          timeLeft: TIME_PER_QUESTION,
          phase: "answering",
          selectedAnswerId: null,
          correctAnswerId: null,
        });
      } catch {
        setError("Failed to load questions. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [category, difficulty]);

  // Timer countdown
  useEffect(() => {
    if (!state || state.phase !== "answering") return;

    timerRef.current = setInterval(() => {
      setState((prev) => {
        if (!prev || prev.phase !== "answering") return prev;
        if (prev.timeLeft <= 1) {
          // Time's up — treat as wrong answer
          return {
            ...prev,
            timeLeft: 0,
            phase: "feedback",
            selectedAnswerId: null,
            correctAnswerId: null, // will be resolved
          };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state?.phase, state?.currentIndex]);

  // When time runs out, check the correct answer
  useEffect(() => {
    if (!state || state.phase !== "feedback" || state.selectedAnswerId !== null) return;
    // Time ran out — need to find correct answer
    async function getCorrect() {
      if (!state) return;
      const q = state.questions[state.currentIndex];
      try {
        const res = await fetch("/api/questions/check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ questionId: q.id, answerId: q.answers[0].id }),
        });
        const data = await res.json();
        setState((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            correctAnswerId: data.correctAnswerId,
            streak: 0,
            answers: [
              ...prev.answers,
              { questionId: q.id, answerId: null, correct: false },
            ],
          };
        });
      } catch {
        // fallback
      }
    }
    getCorrect();
  }, [state?.phase, state?.selectedAnswerId, state?.currentIndex]);

  const handleAnswer = useCallback(
    async (answerId: number) => {
      if (!state || state.phase !== "answering") return;

      // Stop timer
      if (timerRef.current) clearInterval(timerRef.current);

      const q = state.questions[state.currentIndex];

      try {
        const res = await fetch("/api/questions/check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ questionId: q.id, answerId }),
        });
        const data = await res.json();
        const correct = data.correct;
        const points = correct ? calculateScore(state.timeLeft, state.streak) : 0;

        setState((prev) => {
          if (!prev) return prev;
          const newScore = prev.score + points;
          if (correct) setScorePopKey((k) => k + 1);
          return {
            ...prev,
            phase: "feedback",
            selectedAnswerId: answerId,
            correctAnswerId: data.correctAnswerId,
            score: newScore,
            streak: correct ? prev.streak + 1 : 0,
            answers: [
              ...prev.answers,
              { questionId: q.id, answerId, correct },
            ],
          };
        });
      } catch {
        setError("Failed to check answer. Please try again.");
      }
    },
    [state]
  );

  const handleNext = useCallback(() => {
    if (!state) return;
    const nextIndex = state.currentIndex + 1;

    if (nextIndex >= state.questions.length) {
      // Save results
      const finalScore = state.score;
      const total = state.questions.length;

      fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visitorId: getVisitorId(),
          playerName: getPlayerName(),
          score: finalScore,
          totalQuestions: total,
          category: categoryName,
          difficulty,
        }),
      }).catch(() => {});

      onFinish(finalScore, total, state.answers);
      return;
    }

    setState((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        currentIndex: nextIndex,
        timeLeft: TIME_PER_QUESTION,
        phase: "answering",
        selectedAnswerId: null,
        correctAnswerId: null,
      };
    });
  }, [state, categoryName, difficulty, onFinish]);

  // Auto-advance after feedback
  useEffect(() => {
    if (!state || state.phase !== "feedback") return;
    // If correct answer is resolved, auto-advance after delay
    if (state.correctAnswerId === null && state.selectedAnswerId === null) return;

    const timeout = setTimeout(handleNext, 1500);
    return () => clearTimeout(timeout);
  }, [state?.phase, state?.correctAnswerId, handleNext]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-slate-400 text-lg">Loading questions...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-400 mb-4">{error}</p>
        <button
          onClick={onQuit}
          className="px-6 py-2 rounded-lg bg-slate-700 text-slate-200 hover:bg-slate-600 transition-colors"
        >
          Go Back
        </button>
      </div>
    );
  }

  if (!state) return null;

  const question = state.questions[state.currentIndex];

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onQuit}
          className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
          aria-label="Quit game"
        >
          Quit
        </button>
        <div
          key={scorePopKey}
          className={`text-lg font-bold tabular-nums ${scorePopKey > 0 ? "animate-score-pop" : ""}`}
        >
          <span className="text-slate-400 text-sm mr-2">Score</span>
          <span className="text-indigo-400">{state.score}</span>
        </div>
      </div>

      {/* Progress */}
      <ProgressBar current={state.currentIndex} total={state.questions.length} />

      {/* Timer */}
      <div className="mt-4 mb-6">
        <Timer timeLeft={state.timeLeft} />
      </div>

      {/* Streak indicator */}
      {state.streak >= 2 && (
        <div className="text-center mb-3 text-yellow-400 text-sm font-medium animate-slide-in">
          {state.streak} streak! +{Math.round(state.streak * 10)}% bonus
        </div>
      )}

      {/* Question */}
      <div className="bg-slate-800 rounded-2xl p-6 mb-6 border border-slate-700">
        <p className="text-lg sm:text-xl font-medium text-white text-balance leading-relaxed">
          {question.text}
        </p>
      </div>

      {/* Answers */}
      <div className="grid gap-3" role="group" aria-label="Answer choices">
        {question.answers.map((answer, index) => {
          const letter = String.fromCharCode(65 + index);
          let btnClass =
            "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900 ";

          if (state.phase === "feedback") {
            if (answer.id === state.correctAnswerId) {
              btnClass += "border-green-500 bg-green-500/20 text-green-200";
            } else if (answer.id === state.selectedAnswerId && answer.id !== state.correctAnswerId) {
              btnClass += "border-red-500 bg-red-500/20 text-red-200";
            } else {
              btnClass += "border-slate-700 bg-slate-800/30 text-slate-500";
            }
          } else {
            btnClass +=
              "border-slate-700 bg-slate-800/50 text-slate-200 hover:border-indigo-500 hover:bg-indigo-500/10 active:scale-[0.98]";
          }

          return (
            <button
              key={answer.id}
              onClick={() => handleAnswer(answer.id)}
              disabled={state.phase === "feedback"}
              className={btnClass}
              aria-label={`Answer ${letter}: ${answer.text}`}
            >
              <span className="inline-flex items-center gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-700/50 flex items-center justify-center text-sm font-bold">
                  {letter}
                </span>
                <span className="font-medium">{answer.text}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Feedback message */}
      {state.phase === "feedback" && (
        <div className="mt-4 text-center animate-slide-in">
          {state.selectedAnswerId === null ? (
            <span className="text-yellow-400 font-medium">Time&apos;s up!</span>
          ) : state.answers[state.answers.length - 1]?.correct ? (
            <span className="text-green-400 font-medium">Correct!</span>
          ) : (
            <span className="text-red-400 font-medium">Incorrect</span>
          )}
        </div>
      )}
    </div>
  );
}
