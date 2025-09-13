//Components
import CompetitionsComponent from "@/components/competitions/competitions"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

// Actions
import { getBanners } from "@/apiCalls/bannersApiCall"

const CompetitionsPage: React.FC = async (): Promise<JSX.Element> => {
  const banners = await getBanners()

  return <CompetitionsComponent banners={banners} />
}

export default CompetitionsPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Competitions"),
    description: t("Competitions"),
  }
}
