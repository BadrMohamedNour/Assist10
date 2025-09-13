// Components
import { Form, Radio, RadioChangeEvent, Tabs } from "antd"
import CouponTabContent from "./couponTabContent"
import ButtonS2 from "@/components/tools/buttons/buttonS2"
import LangSwitcher from "../../../../tools/langSwitcher/langSwitcher"

// Hooks
import { useDispatch, useSelector } from "react-redux"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import Cookies from "js-cookie"

// Types
import { StepProps } from "@/utils/types"
import { AppDispatch } from "@/store/store"
import { useEffect } from "react"
import { getCouponsThunk, setId } from "@/store/slices/provider/providerSlice"

const Step1: React.FC<StepProps> = ({ isNew, setIsNew }) => {
  const t = useTranslations("Providers")

  const router = useRouter()

  const { coupons, id } = useSelector((state: { serviceProvider: any }) => state.serviceProvider)

  const AProvider = (() => {
    const provoderCookie = Cookies.get("AProvider")
    return provoderCookie ? JSON.parse(provoderCookie) : null
  })()

  const dispatch = useDispatch<AppDispatch>()

  const onChange = (e: RadioChangeEvent) => {
    if (e.target.value) {
      dispatch(setId(null))
    }

    if (setIsNew) {
      setIsNew(e.target.value)
    }
  }

  const nextHandler = () => {
    if (!isNew && !id) {
      return
    }

    if (id) {
      router.push(`/providers/coupons/edit/${id}`)
    } else {
      router.push("/providers/coupons/add")
    }
  }

  const items = [
    {
      key: "1",
      label: t("New"),
      children: <CouponTabContent coupons={coupons.new} key={1} />,
    },
    {
      key: "2",
      label: t("Accepted"),
      children: <CouponTabContent coupons={coupons.accepted} key={2} />,
    },
    {
      key: "3",
      label: t("Current"),
      children: <CouponTabContent coupons={coupons.current} key={3} />,
    },
    {
      key: "4",
      label: t("Suspended"),
      children: <CouponTabContent coupons={coupons.suspensed} key={4} />,
    },
    {
      key: "5",
      label: t("Expired"),
      children: <CouponTabContent coupons={coupons.expired} key={5} />,
    },
    {
      key: "6",
      label: t("Rejected"),
      children: <CouponTabContent coupons={coupons.rejected} key={6} />,
    },
    {
      key: "7",
      label: t("Sold"),
      children: <CouponTabContent coupons={coupons.sold} key={7} />,
    },
  ]

  useEffect(() => {
    dispatch(getCouponsThunk({ email: AProvider.email }))
  }, [])

  return (
    <Form>
      <div className="head flexCenter">
        <h1>{t("Coupon Type")}</h1>
        <LangSwitcher />
      </div>

      <h2>{t("Choose coupon type")}</h2>

      <Radio.Group className="flexColumn" onChange={onChange} value={isNew}>
        <Radio value={true}>{t("New coupon")}</Radio>
        <Radio value={false}>
          <span>{t("My coupons")}</span>
          <span>
            (<strong>{coupons?.count}</strong> {t("Advertisement")})
          </span>
        </Radio>
      </Radio.Group>

      {!isNew && <Tabs destroyInactiveTabPane defaultActiveKey="1" items={items} />}

      <div className="actions flexCenter">
        <ButtonS2 title={t("Next")} onclick={nextHandler} />
      </div>
    </Form>
  )
}

export default Step1
