"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <h1 className="text-3xl font-bold text-red-400 mb-4">Something went wrong</h1>
      <p className="text-slate-400 mb-8">An unexpected error occurred.</p>
      <button
        onClick={reset}
        className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors"
      >
        Try Again
      </button>
    </div>
  );
}
