//Components
import CheckoutComponent from "@/components/subscriptions/checkout/checkout"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const CheckoutPage: React.FC = (): JSX.Element => {
  return <CheckoutComponent />
}

export default CheckoutPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Subscriptions"),
    description: t("Subscriptions"),
  }
}
