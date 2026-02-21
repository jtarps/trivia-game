import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { questionId, answerId } = body;

  if (!questionId || !answerId) {
    return NextResponse.json(
      { error: "questionId and answerId are required" },
      { status: 400 }
    );
  }

  const answer = await prisma.answer.findFirst({
    where: {
      id: answerId,
      questionId: questionId,
    },
  });

  if (!answer) {
    return NextResponse.json({ error: "Answer not found" }, { status: 404 });
  }

  const correctAnswer = await prisma.answer.findFirst({
    where: {
      questionId: questionId,
      isCorrect: true,
    },
  });

  return NextResponse.json({
    correct: answer.isCorrect,
    correctAnswerId: correctAnswer?.id,
  });
}
