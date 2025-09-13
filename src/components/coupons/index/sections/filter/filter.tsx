// Hooks
import { useState } from "react"
import { useDispatch } from "react-redux"

// Styles
import style from "./styles/filter.module.scss"

// Components
import Image from "next/image"
import { Form, Radio, Slider } from "antd"
import DrawerS1 from "@/components/tools/drawer/drawer"
import SelectCountry from "@/components/tools/selectCountry/selectCountry"

// Icons
import filterIcon from "../../../../../../public/icons/filterIcon.svg"

// Types
import { FieldType } from "@/utils/types"
import type { AppDispatch } from "@/store/store"
import type { RadioChangeEvent, FormProps } from "antd"

// Thunks
import { getCoupons, reset, setFilterForm } from "@/store/slices/coupons/couponsSlice"
import { useTranslations } from "next-intl"

const Filter: React.FC = (): JSX.Element => {
  const t = useTranslations("Coupons")

  const [form] = Form.useForm()
  const [filtered, setFiltered] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [category, setCategory] = useState<string>("service")
  const [discountPercentage, setDiscountPercentage] = useState<number[]>([0, 100])

  const dispatch = useDispatch<AppDispatch>()

  const toggleDrawer = () => setDrawerOpen((prev) => !prev)

  const resetFilters = () => {
    setFiltered(false)
    setDiscountPercentage([0, 100])
    setCategory("service")
    form.setFieldValue("country", "")
    dispatch(reset())
    dispatch(getCoupons())
    setDrawerOpen(false)
  }

  const handleCategoryChange = (e: RadioChangeEvent) => setCategory(e.target.value)

  const handleDiscountChange = (value: number[]) => setDiscountPercentage(value)

  const handleSubmit: FormProps<FieldType>["onFinish"] = (values) => {
    setFiltered(true)
    setDrawerOpen(false)
    dispatch(
      setFilterForm({
        category,
        discount_from: discountPercentage ? discountPercentage[0] : 0,
        discount_to: discountPercentage ? discountPercentage[1] : 100,
        country: values.country,
      })
    )
    dispatch(getCoupons())
  }

  return (
    <>
      <button onClick={toggleDrawer} className="radiusBtn">
        <Image src={filterIcon} alt="filter" />

        {filtered && <span></span>}
      </button>

      {/* Filter Drawer */}
      <DrawerS1 title={t("Filter")} onClose={toggleDrawer} open={drawerOpen}>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          autoComplete="off"
          className={style.couponsfilterForm}
        >
          {/* Category Selection */}
          <div className="withBorder">
            <Radio.Group onChange={handleCategoryChange} value={category}>
              <Radio value="service">{t("Services")}</Radio>
              <Radio value="product">{t("Products")}</Radio>
            </Radio.Group>
          </div>

          {/* Discount Percentage */}
          <div className="withBorder">
            <label className="label">{t("Discount percentage")}</label>
            <div className="flexCenter">
              <span className="discountPercentage">{discountPercentage?.[0]}%</span>
              <Slider
                range
                min={0}
                max={100}
                onChange={handleDiscountChange}
                value={discountPercentage as [number, number]}
                className="flex-1"
              />
              <span className="discountPercentage">{discountPercentage?.[1]}%</span>
            </div>
          </div>

          {/* Country Selection */}
          <div className="flexColumn gap-32">
            <div className="flexCenter">
              <div className="flex-1">
                <label className="label">{t("Country")}</label>
                <SelectCountry style={{ width: 251 }} />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="actions flexBetween">
            <button type="submit">{t("Done")}</button>
            <button type="button" className="clear" onClick={resetFilters}>
              {t("Clear filter")}
            </button>
          </div>
        </Form>
      </DrawerS1>
    </>
  )
}

export default Filter
