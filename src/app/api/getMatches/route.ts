import { NextRequest, NextResponse } from "next/server"
import axios from "axios"

export async function GET(request: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(request.url)
  const date = searchParams.get("date") || new Date().toISOString().split("T")[0]
  const locale = searchParams.get("locale") || "en"
  const timezone = searchParams.get("timezone") || "UTC"

  const url: string = `https://api.sportmonks.com/v3/football/leagues/date/${date}?include=today.participants;today.scores;today.periods&timezone=${timezone}&locale=${locale}&api_token=524rhMiGNhggPFZu2PR3nsfX0m3aVQXKZhe6UzpNik2NQRMVkZv5aJ3TBOD0`

  try {
    const { data } = await axios.get(url)
    return NextResponse.json(data, { status: 200 })
  } catch (error) {
    console.error("Error fetching from Sportmonks API:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
