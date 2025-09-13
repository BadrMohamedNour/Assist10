import axios from "@/lib/axios"

// Get Coupon Page Data
export async function getNews(id: string): Promise<any> {
  try {
    const response = await axios.get(`/news/list?tag=${id}`)
    return response.data.data
  } catch (error) {
    throw new Error("Failed to fetch Data")
  }
}
