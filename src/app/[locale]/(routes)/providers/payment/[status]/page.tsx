// Components
import PaymentStatusComponent from "@/components/providers/coupons/status/status"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const PaymentStatusPage: React.FC = (): JSX.Element => {
  return <PaymentStatusComponent />
}

export default PaymentStatusPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Payment"),
    description: t("Payment"),
  }
}
