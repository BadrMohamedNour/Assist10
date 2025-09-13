// Components
import Image from "next/image"
import ShareSection from "./shareSection"
import SubcribeModal from "./modals/subscribeModal"
import { Favorite } from "@/components/tools/favorite/favorite"

// Icons
import clock from "../../../../../public/icons/clockIconS2.svg"

// Types
import { CouponPageProps, Packages } from "@/utils/types"

// Hooks
import { useTranslations } from "next-intl"

const CouponDataSection: React.FC<{ coupon: CouponPageProps; packages: Packages }> = ({ coupon, packages }) => {
  const t = useTranslations("Coupons")

  return (
    <div className="couponDataSection flexColumn">
      <div className="flexBetween">
        <div className="time flexCenter">
          <Image src={clock} alt={t("Time")} />
          <span>{coupon?.timer}</span>
        </div>

        <div className="actions flexCenter">
          <ShareSection />

          <Favorite id={coupon?.id} is_favourite={coupon?.is_favourite} />
        </div>
      </div>

      <h1>{coupon?.title}</h1>

      <div className="provider flexCenter">
        <span className="logo">
          {coupon?.provider_image && <Image src={coupon?.provider_image} alt={coupon?.provider_name} fill={true} />}
        </span>
        <span>{coupon.provider_name}</span>
      </div>

      <div className="priceDetails flexCenter">
        <span className="price">
          {coupon?.price} {coupon.currency}
        </span>
        <span className="oldPrice">
          {coupon?.price_before} {coupon.currency}
        </span>
        <span className="discount">{coupon?.discount}</span>
      </div>

      <div>
        <h2>{t("Offer details")}</h2>
        <p>{coupon?.description}</p>
      </div>

      <SubcribeModal coupon={coupon} packages={packages} />
    </div>
  )
}

export default CouponDataSection
