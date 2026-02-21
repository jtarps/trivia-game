"use client";

import { TIME_PER_QUESTION } from "@/lib/game";

interface TimerProps {
  timeLeft: number;
}

export default function Timer({ timeLeft }: TimerProps) {
  const percentage = (timeLeft / TIME_PER_QUESTION) * 100;
  const isLow = timeLeft <= 5;
  const isCritical = timeLeft <= 3;

  return (
    <div className="w-full" role="timer" aria-label={`${timeLeft} seconds remaining`}>
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-slate-400">Time</span>
        <span
          className={`text-sm font-bold tabular-nums ${
            isCritical ? "text-red-400" : isLow ? "text-yellow-400" : "text-slate-300"
          }`}
        >
          {timeLeft}s
        </span>
      </div>
      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 linear ${
            isCritical
              ? "bg-red-500"
              : isLow
                ? "bg-yellow-500"
                : "bg-indigo-500"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
