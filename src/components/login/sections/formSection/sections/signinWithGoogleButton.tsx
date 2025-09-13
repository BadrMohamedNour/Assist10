"use client"

import axios from "@/lib/axios"

// Components
import Image from "next/image"

// Icons
import google from "../../../../../../public/icons/googleIcon.svg"

// Hooks
import { GoogleOAuthProvider, useGoogleLogin } from "@react-oauth/google"
import { getUserInfo } from "@/utils/getUserInfo"
import { useTranslations } from "next-intl"
import { useRouter } from "next/navigation"
import Cookies from "js-cookie"

const SigninWithGoogleButton: React.FC = (): JSX.Element => {
  const t = useTranslations("Login")

  const router = useRouter()

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      const userInfo = await getUserInfo(tokenResponse.access_token)

      if (userInfo) {
        axios
          .post("/login", {
            provider: "google",
            name: userInfo.name,
            email: userInfo.email,
            phone: userInfo.phone,
            avatar: userInfo.picture,
            device_token: userInfo.sub,
          })
          .then(({ data }) => {
            const userData = {
              provider: data.data.provider,
              name: data.data.name,
              email: data.data.email,
              phone: data.data.phone || "",
              avatar: data.data.avatar,
              device_token: data.data.device_token,
            }

            Cookies.set("AToken", data.data.token)

            Cookies.set("AUser", JSON.stringify(userData))

            router.back()
          })
      }
    },
    onError: () => console.log("Login Failed"),
  })

  return (
    <button onClick={() => login()} className="flexCenter">
      <Image src={google} alt="Google Icon" width={20} height={20} />
      <span>{t("Sign up with Google")}</span>
    </button>
  )
}

const SigninWithGoogleWraaper: React.FC = (): JSX.Element => {
  return (
    <GoogleOAuthProvider clientId="1009094872241-goijom7plbsje1scfgkhrll9ai5ionj5.apps.googleusercontent.com">
      <SigninWithGoogleButton />
    </GoogleOAuthProvider>
  )
}

export default SigninWithGoogleWraaper
