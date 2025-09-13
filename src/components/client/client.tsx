"use client"

// Style
import style from "./styles/clientComponent.module.scss"

// Icons
import phone from "../../../public/icons/phoneIconS1.svg"
import mapPin from "../../../public/icons/pinIconS1.svg"
import email from "../../../public/icons/emailIconS2.svg"
import hint from "../../../public/icons/hintIcon.svg"
import success from "../../../public/icons/done.svg"
import warning from "../../../public/icons/warning.svg"
import failed from "../../../public/icons/failed.svg"
import clipboard from "../../../public/icons/clipboardIconS1.svg"

// Components
import Image from "next/image"
import { Form, Input } from "antd"
import ButtonS2 from "../tools/buttons/buttonS2"
import PageS1 from "@/components/tools/pageS1/pageS1"

// Types
import { AppDispatch } from "@/store/store"

// Hooks
import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { useDispatch, useSelector } from "react-redux"

// Thunks
import { getCouponThunk, scanCouponThunk } from "@/store/slices/client/clientSlice"
import Loading from "../tools/loading/loading"

const ClientComponent: React.FC = () => {
  const t = useTranslations("CustomerLink")

  const { coupon, loading } = useSelector((state: { client: any }) => state.client)

  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState(null)
  const [submiting, setSubmiting] = useState(false)

  const { url }: { url: string } = useParams()

  const [form] = Form.useForm()

  const dispatch = useDispatch<AppDispatch>()

  const handleCopyToClipboard = () => {
    if (url) {
      navigator.clipboard.writeText(coupon.code)
      setCopied(true)
      setTimeout(() => {
        setCopied(false)
      }, 2000)
    }
  }

  const scanCouponHandler = () => {
    form.validateFields().then((values) => {
      setSubmiting(true)
      setStatus(null)

      dispatch(scanCouponThunk({ id: coupon.id, email: values.email })).then((response: any) => {
        setStatus(response.payload.data.message)
        setSubmiting(false)
      })
    })
  }

  useEffect(() => {
    dispatch(getCouponThunk({ url: url }))
  }, [])

  return (
    <PageS1>
      <div className={`${style.clientComponent} flexColumn`}>
        <div className="head">
          <h1>{t("Discount coupon")}</h1>
        </div>

        {loading ? (
          <Loading />
        ) : (
          <>
            <div className="provider flexCenter">
              <div className="img">
                <Image src={coupon?.provider_image} fill={true} alt={coupon?.provider_name} />
              </div>
              <div className="info">
                <h3>{coupon?.provider_name}</h3>
                <ul>
                  <li>
                    <Image src={phone} alt={t("Phone")} />
                    <span>{coupon?.provider_phone}</span>
                  </li>
                  <li>
                    <Image src={mapPin} alt={t("Address")} />
                    <span>{coupon?.provider_location}</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="card coupon">
              <div>
                <h2>{t("Coupon information")}</h2>
                <p>{coupon?.coupon_title}</p>
                <div className="priceSection flexBetween">
                  <div className="flexCenter">
                    <span className="before">{coupon?.coupon_price_before}</span>
                    <span className="price">{coupon?.coupon_price}</span>
                  </div>

                  <div className="discount">
                    {t("Discount")} {coupon?.coupon_discount}
                  </div>
                </div>
                <div className="date">{t("Offer valid until")}: 20/10/2024</div>
              </div>

              <div className="details">
                <h3>{t("Offer details")}</h3>
                <div className="des">{coupon?.description}</div>
              </div>
            </div>

            <div className="card client">
              <h2>{t("Customer Data")}:</h2>

              <div className="flexCenter">
                <div className="img">
                  <Image src={coupon?.user_image} fill={true} alt="" />
                </div>
                <div className="info">
                  <h3>{coupon?.user_name}</h3>
                  <ul>
                    <li>
                      <Image src={phone} alt={t("Phone")} />
                      <span>{coupon?.user_phone}</span>
                    </li>
                    <li>
                      <Image src={email} alt={t("Email")} />
                      <span>{coupon?.user_email}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="card code">
              <div className="flexBetween">
                <div className="flexCenter">
                  <h2>{t("Coupon Code")}:</h2>
                  <span>{coupon?.code}</span>
                </div>

                <div className="flexCenter">
                  {copied && <span className="copied">{t("Copied")}</span>}

                  <button className="flex" onClick={handleCopyToClipboard}>
                    <Image src={clipboard} alt={t("Copy")} />
                  </button>
                </div>
              </div>

              <div className="hint flexCenter">
                <Image src={hint} alt={t("Pay attention")} />
                <span>{t("You can use this code in the online store")}</span>
              </div>
            </div>

            <div className="card confirm">
              <h2>{t("Confirm coupon use")}</h2>

              <Form form={form} layout="vertical">
                <Form.Item
                  name="email"
                  rules={[
                    { required: true, message: t("The advertiser's email must be entered") },
                    { type: "email", message: t("Must be a valid email") },
                  ]}
                  label={t("Enter the advertiser's email")}
                >
                  <Input placeholder="Muhammad@email.com" />
                </Form.Item>

                <ButtonS2 title={t("Scan coupon")} onclick={scanCouponHandler} loading={submiting} />
              </Form>

              {status === "primary" ? (
                <div className="status">
                  <Image src={success} alt={t("Coupon has been Scanned")} />
                  <span>{t("Coupon has been Scanned")}</span>
                </div>
              ) : status === "secondary" ? (
                <div className="status warrning">
                  <Image src={warning} alt={t("The coupon has already been scanned")} />
                  <span>{t("The coupon has already been scanned")}</span>
                </div>
              ) : status === "danger" ? (
                <div className="status failed">
                  <Image src={failed} alt={t("Coupon is not valid for use")} />
                  <span>{t("Coupon is not valid for use")}</span>
                </div>
              ) : null}
            </div>
          </>
        )}
      </div>
    </PageS1>
  )
}

export default ClientComponent
