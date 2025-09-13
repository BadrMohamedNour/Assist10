// Components
import EditCouponComponent from "@/components/providers/coupons/edit/edit"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const EditCouponPage: React.FC = (): JSX.Element => {
  return <EditCouponComponent />
}

export default EditCouponPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Edit Coupon"),
    description: t("Edit Coupon"),
  }
}
