import axios from "@/lib/axios"

// Get Coupon Page Data
export async function getPackages(): Promise<any> {
  try {
    const response = await axios.get(`/packages/list`)
    return response.data.data
  } catch (error) {
    throw new Error("Failed to fetch Data")
  }
}
