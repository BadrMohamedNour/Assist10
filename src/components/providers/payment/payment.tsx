"use client"

// Icons
import chevronDown from "../../../../public/icons/chevronDown.svg"
import calendar from "../../../../public/icons/calenderIcon.svg"
import warning from "../../../../public/icons/warningS1.svg"
import validIcon from "../../../../public/icons/validIcon.svg"
import inVaildIcon from "../../../../public/icons/inVaildIcon.svg"

// Components
import Link from "next/link"
import Image from "next/image"
import ButtonS2 from "@/components/tools/buttons/buttonS2"
import { Button, Checkbox, CheckboxProps, Col, DatePicker, Form, Input, Row, Select } from "antd"
import LangSwitcher from "../../tools/langSwitcher/langSwitcher"

// Hooks
import { useState } from "react"
import { useTranslations } from "next-intl"
import { useRouter } from "next/navigation"
import { useDispatch, useSelector } from "react-redux"
import { useForm } from "antd/es/form/Form"
import Cookies from "js-cookie"
import moment from "moment"

// Types
import { AppDispatch } from "@/store/store"
import { ValidateStatus } from "antd/es/form/FormItem"
import { StepProps } from "@/utils/types"

// Thunks
import { addCouponThunk } from "@/store/slices/provider/providerSlice"
import PageS1 from "@/components/tools/pageS1/pageS1"

const PaymentComponent: React.FC = () => {
  const t = useTranslations("Providers")

  const router = useRouter()

  const { formData } = useSelector((state: { serviceProvider: any }) => state.serviceProvider)

  const [startDate, setStartDate] = useState<string | null>(null)
  const [endDate, setEndDate] = useState<string | null>(null)
  const [agreeTrems, setAgreeTerms] = useState(false)
  const [agreeTremsValid, setAgreeTremsValid] = useState(true)
  const [status, setStatus] = useState<null | string>(null)
  const [loading, setLoading] = useState(false)
  const [totalDays, setTotalDays] = useState<number>(0)
  const [totalCost, setTotalCost] = useState<number>(0)

  const dailyRate = 5 // Cost per day

  const AProvider = (() => {
    const provoderCookie = Cookies.get("AProvider")
    return provoderCookie ? JSON.parse(provoderCookie) : null
  })()

  const [form] = useForm()

  const dispatch = useDispatch<AppDispatch>()

  // Update cost and days whenever startDate or endDate changes
  const calculateCost = (start: string | null, end: string | null) => {
    if (start && end) {
      const startMoment = moment(start)
      const endMoment = moment(end)
      const days = endMoment.diff(startMoment, "days") + 1 // Include the start day
      const cost = days * dailyRate

      setTotalDays(days)
      setTotalCost(cost)
    } else {
      setTotalDays(0)
      setTotalCost(0)
    }
  }

  const onStartDateChange = (_: any, dateString: string | string[]) => {
    const selectedDate = Array.isArray(dateString) ? dateString[0] : dateString
    setStartDate(selectedDate || null)
    calculateCost(selectedDate || null, endDate)
  }

  // Calculate the minimum date (two days from today)
  const twoDaysFromToday = moment().add(2, "days")

  const onEndDateChange = (_: any, dateString: string | string[]) => {
    const selectedDate = Array.isArray(dateString) ? dateString[0] : dateString
    setEndDate(selectedDate || null)
    calculateCost(startDate, selectedDate || null)
  }

  const onChange: CheckboxProps["onChange"] = (e) => {
    setAgreeTerms(e.target.checked)

    if (e.target.checked) {
      setAgreeTremsValid(true)
    }
  }

  const goBack = () => {
    router.back()
  }

  const onFinish = () => {
    form.validateFields().then((values) => {
      if (!agreeTrems) {
        setAgreeTremsValid(agreeTrems)
        return
      }

      formData.append("provider_id", AProvider.id)

      formData.append("start_time", startDate)

      formData.append("end_time", endDate)

      formData.append("fees", totalCost)

      formData.append("payment_method", values.payment_method)

      dispatch(addCouponThunk(formData))
        .then(() => {
          router.push("/providers/payment/success")
        })
        .catch(() => {
          router.push("/providers/payment/failed")
        })
    })
  }

  return (
    <PageS1>
      <div className="providersContent">
        <div className="head flexCenter">
          <h1>{t("Payment")}</h1>
          <LangSwitcher />
        </div>

        <div className="warning flexCenter">
          <Image src={warning} alt={t("Any inappropriate ads will be removed")} />
          <span>{t("Any inappropriate ads will be removed")}</span>
        </div>

        <Form
          form={form}
          name="payment"
          layout="vertical"
          feedbackIcons={(itemStatus: {
            status: ValidateStatus
            errors?: React.ReactNode[]
          }): { error?: React.ReactNode; success?: React.ReactNode } => ({
            error: <Image src={inVaildIcon} alt="Failed" />,
            success: <Image src={validIcon} alt="Success" />,
          })}
        >
          <div className="period">
            <span className="label">{t("Advertisement duration")}</span>
            <Row gutter={[24, 24]}>
              <Col xs={12}>
                <Form.Item
                  name="start_date"
                  rules={[{ required: true, message: t("You must enter the ad start date") }]}
                >
                  <DatePicker
                    onChange={onStartDateChange}
                    placeholder={t("From Date")}
                    suffixIcon={<Image src={calendar} alt="" />}
                    disabledDate={(current) => current && current < twoDaysFromToday.startOf("day")}
                  />
                </Form.Item>
              </Col>

              <Col xs={12}>
                <Form.Item name="end_date" rules={[{ required: true, message: t("The ad end date must be entered") }]}>
                  <DatePicker
                    onChange={onEndDateChange}
                    placeholder={t("To Date")}
                    suffixIcon={<Image src={calendar} alt="" />}
                    disabledDate={(current) => current && !!startDate && current <= moment(startDate).endOf("day")}
                  />
                </Form.Item>
              </Col>
            </Row>
            <div className="hint flexCenter">
              <span>{t("Ad addition fees")}:</span>
              <div className="cost flexCenter">
                <strong>5$</strong>
                <span>/ {t("The day")}</span>
              </div>
            </div>
          </div>

          <Form.Item
            label={t("Payment method")}
            name="payment_method"
            rules={[{ required: true, message: t("You must choose a payment method") }]}
          >
            <Select
              placeholder={t("Select payment method")}
              options={[{ value: "cash", label: t("Cash") }]}
              suffixIcon={<Image src={chevronDown} alt={t("Select")} />}
            />
          </Form.Item>

          <div className="code">
            <label className="label">
              {t("Discount code")} <span>({t("Optional")})</span>
            </label>

            <div>
              <div className="flexCenter">
                <Form.Item
                  name="coupon"
                  className="flex-1 hasValidation"
                  validateStatus={status === "error" ? "error" : status === "success" ? "success" : ""}
                  hasFeedback
                >
                  <Input placeholder={t("Enter discount code")} />
                </Form.Item>

                <Button
                  onClick={() => {
                    setStatus("success")
                  }}
                >
                  {t("Apply")}
                </Button>
              </div>

              {status && <span className="statusCode">{t("Discount code activated")}</span>}
            </div>
          </div>

          <div className={`terms ${!agreeTremsValid ? "invalid" : ""}`}>
            <Checkbox onChange={onChange}>
              {t("Agree to")} <Link href="/terms-conditions">{t("Terms and Conditions")}</Link>
            </Checkbox>
          </div>

          <div className="summary">
            <div className="days flexCenter">
              <h2>{t("Number of days")}:</h2>
              <div className="cost flexCenter">
                <b>{totalDays}</b>
                <span>{t("Day")}</span>
              </div>
            </div>
            <div className="total flexCenter">
              <h2>{t("Total advertising cost")}:</h2>
              <b>{totalCost}$</b>
            </div>
          </div>

          <div className="actions flexCenter">
            <ButtonS2 title={t("Pay and save")} onclick={onFinish} loading={loading} />
            <ButtonS2 title={t("Previous")} onclick={goBack} />
          </div>
        </Form>
      </div>
    </PageS1>
  )
}

export default PaymentComponent
