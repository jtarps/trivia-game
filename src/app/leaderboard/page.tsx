"use client";

import { useState, useEffect } from "react";

interface LeaderboardEntry {
  id: number;
  playerName: string;
  score: number;
  totalQuestions: number;
  category: string;
  difficulty: string;
  completedAt: string;
}

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterDifficulty, setFilterDifficulty] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filterCategory !== "all") params.set("category", filterCategory);
    if (filterDifficulty !== "all") params.set("difficulty", filterDifficulty);

    fetch(`/api/results/leaderboard?${params}`)
      .then((res) => res.json())
      .then(setEntries)
      .catch(() => setEntries([]))
      .finally(() => setLoading(false));
  }, [filterCategory, filterDifficulty]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-3xl font-bold text-white mb-2">Leaderboard</h1>
      <p className="text-slate-400 mb-6">Top scores from all players</p>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label="Filter by category"
        >
          <option value="all">All Categories</option>
          <option value="General Knowledge">General Knowledge</option>
          <option value="Science">Science</option>
          <option value="History">History</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Sports">Sports</option>
        </select>

        <select
          value={filterDifficulty}
          onChange={(e) => setFilterDifficulty(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label="Filter by difficulty"
        >
          <option value="all">All Difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="text-center py-12 text-slate-400">Loading...</div>
      ) : entries.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-400 mb-4">No scores yet. Be the first!</p>
          <a
            href="/"
            className="inline-block px-6 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
          >
            Play Now
          </a>
        </div>
      ) : (
        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left text-xs text-slate-400 uppercase tracking-wider py-3 px-4">
                    Rank
                  </th>
                  <th className="text-left text-xs text-slate-400 uppercase tracking-wider py-3 px-4">
                    Player
                  </th>
                  <th className="text-left text-xs text-slate-400 uppercase tracking-wider py-3 px-4">
                    Score
                  </th>
                  <th className="text-left text-xs text-slate-400 uppercase tracking-wider py-3 px-4 hidden sm:table-cell">
                    Category
                  </th>
                  <th className="text-left text-xs text-slate-400 uppercase tracking-wider py-3 px-4 hidden sm:table-cell">
                    Difficulty
                  </th>
                  <th className="text-left text-xs text-slate-400 uppercase tracking-wider py-3 px-4 hidden md:table-cell">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, index) => (
                  <tr
                    key={entry.id}
                    className={`border-b border-slate-700/50 ${
                      index < 3 ? "bg-slate-700/20" : ""
                    }`}
                  >
                    <td className="py-3 px-4">
                      <span
                        className={`font-bold ${
                          index === 0
                            ? "text-yellow-400"
                            : index === 1
                              ? "text-slate-300"
                              : index === 2
                                ? "text-amber-600"
                                : "text-slate-500"
                        }`}
                      >
                        #{index + 1}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-white font-medium">
                      {entry.playerName}
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-indigo-400 font-bold">{entry.score}</span>
                    </td>
                    <td className="py-3 px-4 text-slate-400 text-sm hidden sm:table-cell">
                      {entry.category}
                    </td>
                    <td className="py-3 px-4 hidden sm:table-cell">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          entry.difficulty === "easy"
                            ? "bg-green-500/20 text-green-400"
                            : entry.difficulty === "medium"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {entry.difficulty}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500 text-sm hidden md:table-cell">
                      {new Date(entry.completedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
