// Components
import LoginComponent from "@/components/login/login"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const LoginPage: React.FC = (): JSX.Element => {
  return <LoginComponent />
}

export default LoginPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Log in"),
    description: t("Log in"),
  }
}
