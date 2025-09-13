//Components
import { getHome } from "@/apiCalls/homeApiCall"
import HomeComponent from "@/components/home/home"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const HomePage: React.FC = async (): Promise<JSX.Element> => {
  const homeData = await getHome()

  return <HomeComponent homeData={homeData} />
}

export default HomePage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Assist 10"),
    description: t("Assist 10"),
  }
}
