//Components
import TermsConditionsComponent from "@/components/menu/termsConditions/termsConditions"

// Types
import { MetaData } from "@/utils/types"

// Actions
import { getTermsConditions } from "@/apiCalls/termsConditionsApiCall"

// Hooks
import { getTranslations } from "next-intl/server"

const TermsConditionsPage: React.FC = async (): Promise<JSX.Element> => {
  const termsConditionsData = await getTermsConditions()

  return <TermsConditionsComponent data={termsConditionsData} />
}

export default TermsConditionsPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Terms and Conditions"),
    description: t("Terms and Conditions"),
  }
}
