// Style
import style from "./styles/couponComponent.module.scss"

// Components
import Coupons from "@/components/tools/coupons/coupons"
import { Col, Row } from "antd"
import CouponDataSection from "./sections/couponDataSection"
import CouponImagesSection from "./sections/couponImagesSection"

// Types
import { CouponPageProps, Packages } from "@/utils/types"

// Hooks
import { useTranslations } from "next-intl"

const CouponComponent: React.FC<{ coupon: CouponPageProps; packages: Packages }> = ({
  coupon,
  packages,
}): JSX.Element => {
  const t = useTranslations("Coupons")

  return (
    <main className={`${style.couponComponent} container`}>
      <section className="coupon">
        <Row gutter={[18, 18]}>
          <Col lg={12}>
            <CouponImagesSection coupon={coupon} />
          </Col>
          <Col lg={12}>
            <CouponDataSection coupon={coupon} packages={packages} />
          </Col>
        </Row>
      </section>

      {!!coupon?.similar_coupons?.length && (
        <section>
          <h3>{t("Related Coupons")}</h3>
          <Coupons coupons={coupon?.similar_coupons} spaceBetween={20} slidesPerView={4} index={1} />
        </section>
      )}
    </main>
  )
}

export default CouponComponent
