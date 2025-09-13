//Components
import PrivacyPolicyComponent from "@/components/menu/privacyPolicy/privacyPolicy"

// Types
import { MetaData } from "@/utils/types"

// Actions
import { getPrivacyPolicy } from "@/apiCalls/privacyPolicyApiCall"

// Hooks
import { getTranslations } from "next-intl/server"

const PrivacyPolicyPage: React.FC = async (): Promise<JSX.Element> => {
  const privacyPolicyData = await getPrivacyPolicy()

  return <PrivacyPolicyComponent data={privacyPolicyData} />
}

export default PrivacyPolicyPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Privacy policy"),
    description: t("Privacy policy"),
  }
}
