// Components
import { Col, Row } from "antd"
import Coupon from "@/components/tools/coupons/coupon/coupon"
import Loading from "@/components/tools/loading/loading"
import NoCoupons from "./noCoupons"
import { useTranslations } from "next-intl"

const MyCouponsSection: React.FC<{ type: string; coupons: any; loading: boolean }> = ({ type, coupons, loading }) => {
  const t = useTranslations("MyCoupons")

  return (
    <section>
      {loading ? (
        <Loading />
      ) : (
        <>
          <h2>
            {t("Number of coupons")}: ({coupons.length})
          </h2>
          <div>
            {coupons.length == 0 ? (
              <NoCoupons type={type} />
            ) : (
              <Row gutter={[20, 20]}>
                {coupons.map((coupon: any) => (
                  <Col xs={24} md={8} xl={6} key={coupon.coupon_id}>
                    <Coupon {...coupon} id={coupon.coupon_id} />
                  </Col>
                ))}
              </Row>
            )}
          </div>
        </>
      )}
    </section>
  )
}

export default MyCouponsSection
