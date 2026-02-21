import { describe, it, expect, beforeAll } from "vitest";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

describe("database integrity", () => {
  beforeAll(async () => {
    // Ensure the database is seeded
    const count = await prisma.category.count();
    if (count === 0) {
      throw new Error("Database is not seeded. Run `npm run db:seed` first.");
    }
  });

  it("has 5 categories", async () => {
    const categories = await prisma.category.findMany();
    expect(categories).toHaveLength(5);
  });

  it("has at least 50 questions", async () => {
    const count = await prisma.question.count();
    expect(count).toBeGreaterThanOrEqual(50);
  });

  it("every question has exactly 4 answers", async () => {
    const questions = await prisma.question.findMany({
      include: { answers: true },
    });
    for (const q of questions) {
      expect(q.answers).toHaveLength(4);
    }
  });

  it("every question has exactly 1 correct answer", async () => {
    const questions = await prisma.question.findMany({
      include: { answers: true },
    });
    for (const q of questions) {
      const correctCount = q.answers.filter((a) => a.isCorrect).length;
      expect(correctCount).toBe(1);
    }
  });

  it("each category has questions for all difficulties", async () => {
    const categories = await prisma.category.findMany();
    for (const cat of categories) {
      for (const diff of ["easy", "medium", "hard"]) {
        const count = await prisma.question.count({
          where: { categoryId: cat.id, difficulty: diff },
        });
        expect(count).toBeGreaterThan(0);
      }
    }
  });

  it("category slugs are unique", async () => {
    const categories = await prisma.category.findMany();
    const slugs = categories.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
