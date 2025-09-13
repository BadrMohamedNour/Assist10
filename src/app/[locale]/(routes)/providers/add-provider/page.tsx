// Components
import AddProviderComponent from "@/components/providers/addProvider/addProvider"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const AddProviderPage: React.FC = (): JSX.Element => {
  return <AddProviderComponent />
}

export default AddProviderPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Add coupon provider"),
    description: t("Add coupon provider"),
  }
}
