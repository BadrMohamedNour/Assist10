import axios from "@/lib/axios"

// Get Voting Page Data
export async function getVotingData(): Promise<any> {
  try {
    const response = await axios.get(`/web/kuwait_league_votes/round`)
    return response.data.data
  } catch (error) {
    throw new Error("Failed to fetch Data")
  }
}
