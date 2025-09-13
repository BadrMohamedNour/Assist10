// Components
import ProvidersCouponsComponent from "@/components/providers/coupons/index/coupons"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const ProvidersCouponsPage: React.FC = (): JSX.Element => {
  return <ProvidersCouponsComponent />
}

export default ProvidersCouponsPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Coupons"),
    description: t("Coupons"),
  }
}
