//Components
import CouponComponent from "@/components/coupons/coupon/coupon"

// Types
import { MetaData, Params } from "@/utils/types"

// Actions
import { getCoupon } from "@/apiCalls/couponApiCall"
import { getPackages } from "@/apiCalls/packagesApiCall"

const CouponPage: React.FC<Params> = async ({ params }): Promise<JSX.Element> => {
  const { id } = params
  const coupon = await getCoupon(id)
  const packages = await getPackages()

  return <CouponComponent coupon={coupon} packages={packages} />
}

export default CouponPage

export async function generateMetadata({ params }: Params): Promise<MetaData> {
  const { id } = params
  const coupon = await getCoupon(id)

  return {
    title: coupon.title,
    description: coupon.description,
    openGraph: {
      title: coupon.title,
      description: coupon.description,
    },
  }
}
