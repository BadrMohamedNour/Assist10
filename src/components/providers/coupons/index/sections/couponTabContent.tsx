// Components
import Image from "next/image"
import { Col, Radio, RadioChangeEvent, Row } from "antd"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { setId } from "@/store/slices/provider/providerSlice"
import { useTranslations } from "next-intl"

const CouponTabContent: React.FC<{
  coupons: any[]
}> = ({ coupons }) => {
  const t = useTranslations("Common")

  const dispatch = useDispatch()

  const onChange = (e: RadioChangeEvent) => {
    dispatch(setId(e.target.value))
  }

  useEffect(() => {
    dispatch(setId(coupons[0]?.id))
  }, [])

  return (
    <Radio.Group
      name="current"
      className="coupons"
      defaultValue={coupons[0]?.id}
      optionType="button"
      onChange={onChange}
    >
      <Row gutter={[20, 20]}>
        {coupons?.map((coupon) => (
          <Col xs={24} md={12} key={coupon.id}>
            {!coupon.isSold ? (
              <Radio value={coupon.id}>
                <div className="coupon flexCenter">
                  <div className="img">
                    <Image src={coupon?.image} alt={t("Coupon")} fill={true} />
                  </div>
                  <div className="flex-1">
                    <div className="title">{coupon?.title}</div>
                    <div className="flexBetween">
                      <div className="prices flexCenter">
                        <div className="price">
                          <span>{coupon?.price}</span> <small>{t("SAR")}</small>
                        </div>
                        <div className="before">
                          <span>{coupon?.price_before}</span> <small>{t("SAR")}</small>
                        </div>
                      </div>
                      <span className="discount">{coupon?.discount}</span>
                    </div>
                  </div>
                </div>
              </Radio>
            ) : (
              <div className="coupon sold flexCenter">
                <div className="img">
                  <Image src={coupon?.image} alt={t("Coupon")} fill={true} />
                </div>
                <div className="info flex-1">
                  <div className="flexBetween">
                    <div className="title">{coupon?.title}</div>
                    <span className="discount">{coupon?.discount}</span>
                  </div>
                  <div className="prices flexCenter">
                    <div className="price">
                      <span>{coupon?.price}</span> <small>{t("SAR")}</small>
                    </div>
                    <div className="before">
                      <span>{coupon?.price_before}</span> <small>{t("SAR")}</small>
                    </div>
                  </div>
                  <ul>
                    <li>
                      <span>{t("Qty")}</span>
                      <span>5</span>
                    </li>
                    <li>
                      <span>{t("Available")}</span>
                      <span>5</span>
                    </li>
                    <li>
                      <span>{t("Sold")}</span>
                      <span>5</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </Col>
        ))}
      </Row>
    </Radio.Group>
  )
}

export default CouponTabContent
