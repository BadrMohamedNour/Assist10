//Components
import SubscriptionComponent from "@/components/subscriptions/index/subscriptions"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const SubscriptionPage: React.FC = (): JSX.Element => {
  return <SubscriptionComponent />
}

export default SubscriptionPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Subscriptions"),
    description: t("Subscriptions"),
  }
}
