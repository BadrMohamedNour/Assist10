import Cookies from "js-cookie"

export const getProvider = () => {
  const providerCookie = Cookies.get("AProvider")
  return providerCookie ? JSON.parse(providerCookie) : null
}
