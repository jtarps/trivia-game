"use client";

import { useState, useEffect } from "react";
import { Difficulty, GameState } from "@/lib/game";
import CategoryPicker from "@/components/CategoryPicker";
import DifficultyPicker from "@/components/DifficultyPicker";
import NamePrompt from "@/components/NamePrompt";
import GamePlay from "@/components/GamePlay";
import GameOver from "@/components/GameOver";
import FeedbackModal from "@/components/FeedbackModal";

type Screen = "home" | "playing" | "finished";

interface Category {
  id: number;
  name: string;
  slug: string;
  emoji: string;
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("home");
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [showNamePrompt, setShowNamePrompt] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    total: number;
    answers: GameState["answers"];
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        if (data.length > 0) setSelectedCategory(data[0].slug);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  function handleStart() {
    if (!selectedCategory) return;
    setResult(null);
    setScreen("playing");
  }

  function handleFinish(score: number, total: number, answers: GameState["answers"]) {
    setResult({ score, total, answers });
    setScreen("finished");
  }

  function handlePlayAgain() {
    setResult(null);
    setScreen("playing");
  }

  function handleHome() {
    setResult(null);
    setScreen("home");
  }

  const selectedCategoryObj = categories.find((c) => c.slug === selectedCategory);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-slate-400 text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {screen === "home" && (
        <div className="animate-fade-in">
          <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3">
              Trivia Game
            </h1>
            <p className="text-slate-400 text-lg">
              Test your knowledge across different categories!
            </p>
          </div>

          {/* Name prompt toggle */}
          <div className="max-w-lg mx-auto">
            {showNamePrompt ? (
              <NamePrompt onDone={() => setShowNamePrompt(false)} />
            ) : (
              <button
                onClick={() => setShowNamePrompt(true)}
                className="block mx-auto text-sm text-slate-500 hover:text-indigo-400 transition-colors mb-6"
              >
                Set your player name
              </button>
            )}
          </div>

          {/* Category selection */}
          <div className="max-w-lg mx-auto mb-8">
            <h2 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-3">
              Choose a Category
            </h2>
            <CategoryPicker
              categories={categories}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </div>

          {/* Difficulty */}
          <div className="max-w-lg mx-auto mb-8">
            <h2 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-3">
              Difficulty
            </h2>
            <DifficultyPicker selected={difficulty} onSelect={setDifficulty} />
          </div>

          {/* Start button */}
          <div className="max-w-lg mx-auto">
            <button
              onClick={handleStart}
              disabled={!selectedCategory}
              className="w-full py-4 rounded-xl bg-indigo-600 text-white text-lg font-bold hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
            >
              Start Game
            </button>
          </div>
        </div>
      )}

      {screen === "playing" && selectedCategoryObj && (
        <GamePlay
          key={`${selectedCategory}-${difficulty}-${Date.now()}`}
          category={selectedCategory}
          categoryName={selectedCategoryObj.name}
          difficulty={difficulty}
          onFinish={handleFinish}
          onQuit={handleHome}
        />
      )}

      {screen === "finished" && result && (
        <GameOver
          score={result.score}
          totalQuestions={result.total}
          answers={result.answers}
          onPlayAgain={handlePlayAgain}
          onHome={handleHome}
        />
      )}

      {/* Feedback button */}
      <div className="fixed bottom-4 right-4">
        <button
          onClick={() => setShowFeedback(true)}
          className="px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-slate-400 text-sm hover:text-white hover:border-slate-500 transition-colors shadow-lg"
          aria-label="Send feedback"
        >
          Feedback
        </button>
      </div>

      {showFeedback && <FeedbackModal onClose={() => setShowFeedback(false)} />}
    </div>
  );
}
