// Components
import ProvidersComponent from "@/components/providers/index"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const ProvidersPage: React.FC = (): JSX.Element => {
  return <ProvidersComponent />
}

export default ProvidersPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Coupon Providers"),
    description: t("Coupon Providers"),
  }
}
