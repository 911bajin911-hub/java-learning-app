import { NextRequest, NextResponse } from "next/server";
import { redis } from "@/lib/redis";

function redisKey(code: string) {
  return `progress:${code.toUpperCase()}`;
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  if (!code || code.length !== 6) {
    return NextResponse.json({ error: "Invalid sync code" }, { status: 400 });
  }

  try {
    const data = await redis.get(redisKey(code));
    if (!data) {
      return NextResponse.json({ data: null, updatedAt: null });
    }
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ data: null, updatedAt: null });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { code, data, updatedAt } = await request.json();
    if (!code || code.length !== 6) {
      return NextResponse.json({ error: "Invalid sync code" }, { status: 400 });
    }

    await redis.set(redisKey(code), JSON.stringify({ data, updatedAt }));
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
