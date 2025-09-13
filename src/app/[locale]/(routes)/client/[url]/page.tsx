// Components
import ClientComponent from "@/components/client/client"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const CustomerLinkPage: React.FC = (): JSX.Element => {
  return <ClientComponent />
}

export default CustomerLinkPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Customer Link"),
    description: t("Customer Link"),
  }
}
