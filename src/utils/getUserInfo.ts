import axios from "axios"

export const getUserInfo = async (token: string) => {
  const response = await axios
    .get("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data)

  return response
}
