import axios from "@/lib/axios"

// Get Bannners Data
export async function getBanners(): Promise<any> {
  try {
    const response = await axios.get(`/banners/list`)
    return response.data.data.banner
  } catch (error) {
    throw new Error("Failed to fetch Data")
  }
}
