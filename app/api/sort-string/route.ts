import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body || typeof body.data !== "string") {
      return NextResponse.json(
        { error: "Invalid request. Expected JSON body with a 'data' string field." },
        { status: 400 }
      );
    }

    const characters: string[] = body.data.split("");
    const sorted: string[] = characters.sort((a, b) => a.localeCompare(b));

    return NextResponse.json({ word: sorted }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Failed to parse request body. Ensure Content-Type is application/json." },
      { status: 400 }
    );
  }
}