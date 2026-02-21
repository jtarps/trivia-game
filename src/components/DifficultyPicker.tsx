"use client";

import { Difficulty } from "@/lib/game";

interface DifficultyPickerProps {
  selected: Difficulty;
  onSelect: (d: Difficulty) => void;
}

const difficulties: { value: Difficulty; label: string; color: string }[] = [
  { value: "easy", label: "Easy", color: "text-green-400 border-green-500 bg-green-500/20" },
  { value: "medium", label: "Medium", color: "text-yellow-400 border-yellow-500 bg-yellow-500/20" },
  { value: "hard", label: "Hard", color: "text-red-400 border-red-500 bg-red-500/20" },
];

export default function DifficultyPicker({ selected, onSelect }: DifficultyPickerProps) {
  return (
    <div className="flex gap-3" role="radiogroup" aria-label="Select difficulty">
      {difficulties.map((d) => (
        <button
          key={d.value}
          role="radio"
          aria-checked={selected === d.value}
          onClick={() => onSelect(d.value)}
          className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900 ${
            selected === d.value
              ? d.color
              : "border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600"
          }`}
        >
          {d.label}
        </button>
      ))}
    </div>
  );
}
