//Components
import SupportComponent from "@/components/support/support"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const SupportPage: React.FC = (): JSX.Element => {
  return <SupportComponent />
}

export default SupportPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Contact Us"),
    description: t("Contact Us"),
  }
}
