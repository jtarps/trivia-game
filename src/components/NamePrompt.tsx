"use client";

import { useState } from "react";
import { getPlayerName, setPlayerName } from "@/lib/game";

interface NamePromptProps {
  onDone: () => void;
}

export default function NamePrompt({ onDone }: NamePromptProps) {
  const [name, setName] = useState(getPlayerName());

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPlayerName(name);
    onDone();
  }

  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 mb-6 animate-slide-in">
      <form onSubmit={handleSubmit} className="flex gap-3 items-end">
        <div className="flex-1">
          <label htmlFor="player-name" className="block text-sm text-slate-400 mb-1">
            Your Name (for the leaderboard)
          </label>
          <input
            id="player-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Anonymous"
            maxLength={30}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors"
        >
          Save
        </button>
      </form>
    </div>
  );
}
