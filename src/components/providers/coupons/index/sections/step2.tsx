import { useState } from "react"

// Components
import { Form, Radio, RadioChangeEvent } from "antd"
import ButtonS2 from "@/components/tools/buttons/buttonS2"
import LangSwitcher from "../../../../tools/langSwitcher/langSwitcher"

// Hooks
import { useDispatch } from "react-redux"
import { useTranslations } from "next-intl"

// Types
import { AppDispatch } from "@/store/store"

// Actions
import { setType } from "@/store/slices/provider/providerSlice"

// Thunks
import { getCategories } from "@/store/slices/categories/categoriesSlice"

const Step2: React.FC<{ prev: () => void; next: () => void }> = ({ prev, next }) => {
  const t = useTranslations("Providers")

  const [value, setValue] = useState("service")

  const dispatch = useDispatch<AppDispatch>()

  const onChange = (e: RadioChangeEvent) => {
    setValue(e.target.value)
    dispatch(setType(e.target.value))
    dispatch(getCategories({ type: e.target.value }))
  }

  const nextHandler = () => {
    dispatch(setType(value))
    next()
  }

  return (
    <>
      <div className="head flexCenter">
        <h1>{t("Coupon Type")}</h1>
        <LangSwitcher />
      </div>

      <Form name="coupon_type">
        <h2>{t("Choose the type of coupon you want to add")}</h2>
        <Radio.Group onChange={onChange} value={value}>
          <Radio value="service">{t("Service")}</Radio>
          <Radio value="product">{t("Product")}</Radio>
        </Radio.Group>

        <div className="actions flexCenter">
          <ButtonS2 title={t("Next")} onclick={nextHandler} />
          <ButtonS2 title={t("Previous")} onclick={prev} />
        </div>
      </Form>
    </>
  )
}

export default Step2
