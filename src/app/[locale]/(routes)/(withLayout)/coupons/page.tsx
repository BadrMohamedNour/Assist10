//Components
import CouponsComponent from "@/components/coupons/index"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const CouponsPage: React.FC = (): JSX.Element => {
  return <CouponsComponent />
}

export default CouponsPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Coupons"),
    description: t("Coupons"),
  }
}
