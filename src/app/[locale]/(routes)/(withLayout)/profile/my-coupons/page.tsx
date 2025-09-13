//Components
import MyCouponsComponent from "@/components/myCoupons/myCoupons"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const MyCouponsPage: React.FC = (): JSX.Element => {
  return <MyCouponsComponent />
}

export default MyCouponsPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("My coupons"),
    description: t("My coupons"),
  }
}
