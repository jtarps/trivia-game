import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { message, page } = body;

  if (!message || message.trim().length === 0) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  const feedback = await prisma.feedback.create({
    data: {
      message: message.trim(),
      page: page || "",
    },
  });

  return NextResponse.json(feedback);
}
