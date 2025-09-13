import axios from "axios"
import Cookies from "js-cookie"
import { getCookie } from "@/utils/getCookies"
import allUrl from "../config/allUrl.json"

const axiosInstance = axios.create({
  baseURL: allUrl.apiUrl,
  headers: {
    common: {
      lang: Cookies.get("NEXT_LOCALE") || "en",
    },
  },
})

axiosInstance.interceptors.request.use(
  async (config) => {
    const isServer = typeof window === "undefined"

    if (isServer) {
      const locale = await getCookie("NEXT_LOCALE")
      const AToken = await getCookie("AToken")

      config.headers.Authorization = "Bearer " + AToken
      config.headers.lang = locale
    } else {
      config.headers.Authorization = "Bearer " + Cookies.get("AToken")
      config.headers.lang = Cookies.get("NEXT_LOCALE")
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

export default axiosInstance
