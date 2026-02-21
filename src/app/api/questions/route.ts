import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get("category");
  const difficulty = searchParams.get("difficulty");
  const limit = parseInt(searchParams.get("limit") || "10", 10);

  if (!category) {
    return NextResponse.json({ error: "Category is required" }, { status: 400 });
  }

  const where: Record<string, unknown> = {
    category: { slug: category },
  };

  if (difficulty && difficulty !== "all") {
    where.difficulty = difficulty;
  }

  const questions = await prisma.question.findMany({
    where,
    include: {
      answers: {
        select: {
          id: true,
          text: true,
        },
      },
    },
    take: 50, // get a pool to randomize from
  });

  // Shuffle and take `limit` questions
  const shuffled = questions.sort(() => Math.random() - 0.5).slice(0, limit);

  // Shuffle answer order for each question
  const result = shuffled.map((q) => ({
    id: q.id,
    text: q.text,
    difficulty: q.difficulty,
    answers: q.answers.sort(() => Math.random() - 0.5),
  }));

  return NextResponse.json(result);
}
