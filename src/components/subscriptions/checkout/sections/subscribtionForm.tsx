import { useState } from "react"

// Components
import Image from "next/image"
import { Checkbox, CheckboxProps, Form, Input, Select } from "antd"
import ButtonS2 from "@/components/tools/buttons/buttonS2"
import Success from "../sections/modals/successModal"
import Failed from "../sections/modals/failedModal"

// Icons
import chevronDown from "../../../../../public/icons/chevronDown.svg"
import validIcon from "../../../../../public/icons/validIcon.svg"
import inVaildIcon from "../../../../../public/icons/inVaildIcon.svg"

// Hooks
import { useTranslations } from "next-intl"
import { useDispatch } from "react-redux"

// Types
import { AppDispatch } from "@/store/store"
import { ValidateStatus } from "antd/es/form/FormItem"

// Thunks
import { addSubscriptionsThunk } from "@/store/slices/subscriptions/subscriptionsSlice"

const SubscribtionForm: React.FC<{ plan: any; type: string }> = ({ plan, type }) => {
  const t = useTranslations("Forms")

  const [agreeTrems, setAgreeTerms] = useState(true)
  const [loading, setLoading] = useState(false)
  const [couponLoading, setCuoponLoading] = useState(false)

  const [showSuccess, setShowSuccess] = useState(false)
  const [showFailed, setShowFailed] = useState(false)
  const [status, setStatus] = useState<null | string>(null)

  const dispatch = useDispatch<AppDispatch>()

  const onChange: CheckboxProps["onChange"] = (e) => {
    setAgreeTerms(!e.target.checked)
  }

  const applyCouponHandler = () => {
    setCuoponLoading(true)
    setStatus("success")
    setCuoponLoading(false)
  }

  const onFinish = () => {
    setLoading(true)

    dispatch(
      addSubscriptionsThunk({
        package_id: plan.id,
        payment_method: "cash",
        fees: type === "yearly" ? plan?.yearly_price : plan?.monthly_price,
        duration: type,
      })
    )
      .then(() => {
        setShowSuccess(true)
      })
      .catch(() => {
        setShowFailed(true)
      })
      .finally(() => {
        setLoading(false)
      })
  }

  return (
    <>
      <div className="card">
        <Form
          layout="vertical"
          autoComplete="off"
          name="subscribtion"
          feedbackIcons={(itemStatus: {
            status: ValidateStatus
            errors?: React.ReactNode[]
          }): { error?: React.ReactNode; success?: React.ReactNode } => ({
            error: <Image src={inVaildIcon} alt="Failed" />,
            success: <Image src={validIcon} alt="Success" />,
          })}
        >
          <Form.Item label={t("Payment method")} name="payment">
            <Select
              placeholder={t("Choose payment method")}
              showSearch={false}
              options={[{ value: 1, label: t("Cash") }]}
              suffixIcon={<Image src={chevronDown} alt={t("Select")} />}
            />
          </Form.Item>

          <div className="code">
            <Form.Item
              name="code"
              validateStatus={status === "error" ? "error" : status === "success" ? "success" : ""}
              hasFeedback
            >
              <label htmlFor="code">
                {t("Discount code")} <span>({t("Optional")})</span>
              </label>
              <div className="flexCenter">
                <Input placeholder={t("Enter discount code")} />
                <ButtonS2 title={t("Apply")} onclick={applyCouponHandler} loading={couponLoading} />
              </div>
            </Form.Item>
            {status && <span className="status">{t("Discount code activated")}</span>}
          </div>

          {status && (
            <div className="discount">
              <span>قيمة الاشتراك بعد الخصم: </span>
              <span>3$</span>
              <span> / شهرياً</span>
            </div>
          )}

          <Form.Item name="remember">
            <Checkbox onChange={onChange}>{t("Agree to the terms and conditions")}</Checkbox>
          </Form.Item>

          <div className="actions">
            <ButtonS2 title={t("Pay")} onclick={onFinish} disabled={agreeTrems} loading={loading} />
          </div>
        </Form>
      </div>

      <Success showSuccess={showSuccess} />
      <Failed showFailed={showFailed} setShowFailed={setShowFailed} />
    </>
  )
}

export default SubscribtionForm
