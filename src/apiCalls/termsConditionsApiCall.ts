import axios from "@/lib/axios"

// Get Terms & Conditions Page Data
export async function getTermsConditions(): Promise<any> {
  try {
    const response = await axios.get(`/terms`)

    return response.data.data.terms
  } catch (error) {
    throw new Error("Failed to fetch Data")
  }
}
