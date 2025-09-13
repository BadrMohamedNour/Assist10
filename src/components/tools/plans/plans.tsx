import { useState } from "react"

// Style
import style from "./styles/plans.module.scss"

// Components
import { Radio, RadioChangeEvent } from "antd"
import ButtonS2 from "../buttons/buttonS2"
import Plan from "./sections/plan"

// Types
import { Packages } from "@/utils/types"

// Hooks
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"

const Plans: React.FC<{ packages: Packages }> = ({ packages }) => {
  const t = useTranslations("Subscriptions")

  const [selectedPlan, setSelectedPlan] = useState("yearly")

  const router = useRouter()

  const handlePlanChange = (e: RadioChangeEvent) => {
    setSelectedPlan(e.target.value)
  }

  const navigateToSubscription = () => {
    router.push(`/profile/subscriptions/${selectedPlan}`)
  }

  return (
    <div className={style.plans}>
      <Plan plan={packages?.monthly?.[0]} />

      <Radio.Group onChange={handlePlanChange} value={selectedPlan} className="types">
        <Radio value="yearly">
          <div className="flexCenter">
            <span className="title">{t("Yearly")}</span>
            <span className="discount flexCenter">
              <span>{t("Save")}</span>
              {packages?.yearly?.[0].yearly_discount && <span>{packages?.yearly?.[0].yearly_discount}</span>}
            </span>
          </div>
          <span className="price">{packages?.yearly?.[0].yearly_price} $</span>
        </Radio>
        <Radio value="monthly">
          <span className="title">{t("Monthly")}</span>
          <span className="price">{packages?.monthly?.[0].monthly_price} $</span>
        </Radio>
      </Radio.Group>

      <ButtonS2 title={t("Subscribe now")} onclick={navigateToSubscription} />
    </div>
  )
}

export default Plans
