// Components
import Image from "next/image"

// Icons
import planIcon from "../../../../../public/icons/planIcon.svg"
import checked from "../../../../../public/icons/checkedIcon.svg"

// Hooks
import { useTranslations } from "next-intl"

const PlanSection: React.FC<{ plan: any; type: string }> = ({ plan, type }) => {
  const t = useTranslations("Subscriptions")

  return (
    <div className="card plan">
      <div className="planHead">
        <div>
          <Image src={planIcon} alt={t("Subscriptions")} />
        </div>

        <div>
          <h3>{t("Subscribe to the")}”Premium”</h3>
          <span>{type === "yearly" ? t("Yearly") : t("Monthly")}</span>
        </div>
      </div>

      <div className="flexCenter">
        <h4>{t("Subscription value")}:</h4>
        <div className="price">
          <span>{type === "yearly" ? plan?.yearly_price : plan?.monthly_price} $</span>
          <span>{plan?.yearly_discount}</span>
        </div>
      </div>

      <div className="features">
        <h5>{t("Subscription features")}</h5>
        <ul>
          {plan?.advantages?.map((advantage: { id: number; name: string }) => (
            <li key={advantage.id}>
              <span className="icon">
                <Image src={checked} alt={t("Checked")} />
              </span>
              <span>{advantage.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default PlanSection
