import axios from "@/lib/axios"

// Get Coupon Page Data
export async function getCoupon(id: string): Promise<any> {
  try {
    const response = await axios.get(`/web/coupon/${id}`)
    return response.data.data
  } catch (error) {
    throw new Error("Failed to fetch Data")
  }
}
