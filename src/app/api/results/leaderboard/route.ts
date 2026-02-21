import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get("category") || undefined;
  const difficulty = searchParams.get("difficulty") || undefined;

  const where: Record<string, string> = {};
  if (category && category !== "all") where.category = category;
  if (difficulty && difficulty !== "all") where.difficulty = difficulty;

  const results = await prisma.gameSession.findMany({
    where,
    orderBy: { score: "desc" },
    take: 50,
  });

  return NextResponse.json(results);
}
