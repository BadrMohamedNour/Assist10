// Components
import PaymentComponent from "@/components/providers/payment/payment"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const ProvidersPage: React.FC = (): JSX.Element => {
  return <PaymentComponent />
}

export default ProvidersPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Payment"),
    description: t("Payment"),
  }
}
