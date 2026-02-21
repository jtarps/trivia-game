"use client";

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-slate-400 whitespace-nowrap">
        Question {current} of {total}
      </span>
      <div className="flex-1 flex gap-1">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full transition-colors duration-300 ${
              i < current
                ? "bg-indigo-500"
                : i === current
                  ? "bg-indigo-400/50"
                  : "bg-slate-700"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
