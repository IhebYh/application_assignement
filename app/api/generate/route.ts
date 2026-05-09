import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export const runtime = "nodejs";

function parseQuestions(text: string): string[] {
  return text
    .split("\n")
    .map((line) =>
      line
        .replace(/^\s*[-*•]\s*/, "")
        .replace(/^\s*\d+[\.\)]\s*/, "")
        .trim()
    )
    .filter(Boolean)
    .slice(0, 3);
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Server is not configured" },
      { status: 500 }
    );
  }

  let jobTitle = "";
  try {
    const body = await request.json();
    jobTitle = typeof body?.jobTitle === "string" ? body.jobTitle.trim() : "";
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (!jobTitle) {
    return NextResponse.json(
      { error: "Please enter a job title" },
      { status: 400 }
    );
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `Generate exactly 3 thoughtful interview questions for a ${jobTitle} role.
Keep them concise, professional, and specific to the role.
Return one question per line. No numbering, no bullet points, no markdown, no extra commentary.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const questions = parseQuestions(text);

    if (questions.length === 0) {
      return NextResponse.json(
        { error: "No questions generated. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ questions });
  } catch (err) {
    console.error("Gemini error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
