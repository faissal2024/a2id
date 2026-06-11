import { NextResponse, type NextRequest } from "next/server"
import { getLeaderboard, submitLeaderboardScore } from "@/lib/leaderboard-service"

type Period = "weekly" | "monthly" | "allTime"

const requests = new Map<string, { count: number; resetAt: number }>()
const WINDOW_MS = 60_000
const MAX_REQUESTS = 30

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  const period = readPeriod(request.nextUrl.searchParams.get("period"))
  return NextResponse.json({ players: getLeaderboard(period) })
}

export async function POST(request: NextRequest) {
  const blocked = blockCrossOrigin(request)
  if (blocked) return blocked

  const limited = rateLimit(request)
  if (limited) return limited

  try {
    const payload = await request.json()
    const result = submitLeaderboardScore(payload)
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }
    return NextResponse.json(result)
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }
}

function blockCrossOrigin(request: NextRequest) {
  const origin = request.headers.get("origin")
  if (!origin) return null

  const host = request.headers.get("host")
  try {
    if (new URL(origin).host !== host) {
      return NextResponse.json({ error: "Invalid request origin" }, { status: 403 })
    }
  } catch {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 })
  }

  return null
}

function readPeriod(period: string | null): Period {
  return period === "monthly" || period === "allTime" ? period : "weekly"
}

function rateLimit(request: NextRequest) {
  const key = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
  const now = Date.now()
  const current = requests.get(key)

  if (!current || current.resetAt < now) {
    requests.set(key, { count: 1, resetAt: now + WINDOW_MS })
    return null
  }

  if (current.count >= MAX_REQUESTS) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 })
  }

  current.count += 1
  return null
}
