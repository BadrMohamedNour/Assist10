import axios from "@/lib/axios"

// Get Home Page Data
export async function getHome(): Promise<any> {
  try {
    const response = await axios.get(`/web/home`)
    return response.data.data
  } catch (error) {
    throw new Error("Failed to fetch Data")
  }
}
