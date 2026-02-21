import { describe, it, expect } from "vitest";
import {
  calculateScore,
  POINTS_CORRECT,
  POINTS_BONUS_TIME,
  TIME_PER_QUESTION,
  STREAK_MULTIPLIER,
  QUESTIONS_PER_GAME,
} from "@/lib/game";

describe("calculateScore", () => {
  it("returns base points + time bonus for instant answer with no streak", () => {
    const score = calculateScore(TIME_PER_QUESTION, 0);
    expect(score).toBe(POINTS_CORRECT + POINTS_BONUS_TIME);
  });

  it("returns base points only when time runs out", () => {
    const score = calculateScore(0, 0);
    expect(score).toBe(POINTS_CORRECT);
  });

  it("gives half time bonus at half time", () => {
    const score = calculateScore(TIME_PER_QUESTION / 2, 0);
    const expectedTimeBonus = Math.round((0.5) * POINTS_BONUS_TIME);
    expect(score).toBe(POINTS_CORRECT + expectedTimeBonus);
  });

  it("includes streak bonus", () => {
    const streak = 3;
    const score = calculateScore(0, streak);
    const expectedStreakBonus = Math.round(POINTS_CORRECT * streak * STREAK_MULTIPLIER);
    expect(score).toBe(POINTS_CORRECT + expectedStreakBonus);
  });

  it("combines time bonus and streak bonus", () => {
    const streak = 5;
    const time = 10;
    const score = calculateScore(time, streak);
    const expectedTimeBonus = Math.round((time / TIME_PER_QUESTION) * POINTS_BONUS_TIME);
    const expectedStreakBonus = Math.round(POINTS_CORRECT * streak * STREAK_MULTIPLIER);
    expect(score).toBe(POINTS_CORRECT + expectedTimeBonus + expectedStreakBonus);
  });
});

describe("game constants", () => {
  it("has 10 questions per game", () => {
    expect(QUESTIONS_PER_GAME).toBe(10);
  });

  it("has 15 seconds per question", () => {
    expect(TIME_PER_QUESTION).toBe(15);
  });

  it("gives 100 base points", () => {
    expect(POINTS_CORRECT).toBe(100);
  });
});
