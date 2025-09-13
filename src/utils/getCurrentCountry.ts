import axios from "axios"

export const getCountryFromCoords = async (lat: number, lng: number, fullAddress: boolean): Promise<string | null> => {
  const apiKey = "AIzaSyCSLs9lxP1-wZvvd-uJRp58ezXxbpwUfts"

  const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}`

  try {
    const response = await axios.get(url)
    const results = response.data.results

    if (results.length > 0) {
      const country = results.find((result: any) => result.types.includes("country"))

      return country ? (fullAddress ? results[0].formatted_address : country.formatted_address) : null
    }
    return null
  } catch (error) {
    console.error("Error during reverse geocoding:", error)
    return null
  }
}
