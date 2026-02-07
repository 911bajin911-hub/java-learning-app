import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const PROGRESS_FILE = path.join(process.cwd(), "data", "progress.json");

async function ensureDir() {
  const dir = path.dirname(PROGRESS_FILE);
  try {
    await fs.access(dir);
  } catch {
    await fs.mkdir(dir, { recursive: true });
  }
}

export async function GET() {
  try {
    await ensureDir();
    const data = await fs.readFile(PROGRESS_FILE, "utf-8");
    return NextResponse.json(JSON.parse(data));
  } catch {
    return NextResponse.json({
      chapters: {},
      exerciseResults: {},
      dailyLog: {},
      mistakes: [],
    });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    await ensureDir();
    await fs.writeFile(PROGRESS_FILE, JSON.stringify(body, null, 2), "utf-8");
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to save progress" },
      { status: 500 }
    );
  }
}
