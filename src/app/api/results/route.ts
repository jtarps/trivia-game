import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { visitorId, playerName, score, totalQuestions, category, difficulty } = body;

  if (!visitorId || score === undefined || !totalQuestions || !category || !difficulty) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const session = await prisma.gameSession.create({
    data: {
      visitorId,
      playerName: playerName || "Anonymous",
      score,
      totalQuestions,
      category,
      difficulty,
    },
  });

  return NextResponse.json(session);
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const visitorId = searchParams.get("visitorId");

  if (!visitorId) {
    return NextResponse.json({ error: "visitorId is required" }, { status: 400 });
  }

  const sessions = await prisma.gameSession.findMany({
    where: { visitorId },
    orderBy: { completedAt: "desc" },
    take: 20,
  });

  return NextResponse.json(sessions);
}
