export const QUESTIONS_PER_GAME = 10;
export const TIME_PER_QUESTION = 15; // seconds
export const POINTS_CORRECT = 100;
export const POINTS_BONUS_TIME = 50; // max bonus for fast answers
export const STREAK_MULTIPLIER = 0.1; // 10% bonus per streak

export type Difficulty = "easy" | "medium" | "hard";

export interface QuestionData {
  id: number;
  text: string;
  difficulty: string;
  answers: {
    id: number;
    text: string;
  }[];
}

export interface GameState {
  questions: QuestionData[];
  currentIndex: number;
  score: number;
  streak: number;
  answers: { questionId: number; answerId: number | null; correct: boolean }[];
  category: string;
  difficulty: Difficulty;
  timeLeft: number;
  phase: "answering" | "feedback" | "finished";
  selectedAnswerId: number | null;
  correctAnswerId: number | null;
}

export function calculateScore(
  timeLeft: number,
  streak: number
): number {
  const timeBonus = Math.round((timeLeft / TIME_PER_QUESTION) * POINTS_BONUS_TIME);
  const streakBonus = Math.round(POINTS_CORRECT * streak * STREAK_MULTIPLIER);
  return POINTS_CORRECT + timeBonus + streakBonus;
}

export function getVisitorId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("trivia-visitor-id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("trivia-visitor-id", id);
  }
  return id;
}

export function getPlayerName(): string {
  if (typeof window === "undefined") return "Anonymous";
  return localStorage.getItem("trivia-player-name") || "Anonymous";
}

export function setPlayerName(name: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("trivia-player-name", name.trim() || "Anonymous");
}
