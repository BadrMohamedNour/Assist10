// Components
import AddCouponComponent from "@/components/providers/coupons/add/add"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const AddCouponsPage: React.FC = (): JSX.Element => {
  return <AddCouponComponent />
}

export default AddCouponsPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Coupons"),
    description: t("Coupons"),
  }
}
