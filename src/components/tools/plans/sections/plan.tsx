// Components
import Image from "next/image"

// Icons
import planIcon from "../../../../../public/icons/crown.svg"
import checked from "../../../../../public/icons/checkedIcon.svg"

// Hooks
import { useTranslations } from "next-intl"

const Plan: React.FC<{ plan: any }> = ({ plan }): JSX.Element => {
  const t = useTranslations("Subscriptions")

  return (
    <div className="plan">
      <div className="planHead">
        <div className="icon">
          <Image src={planIcon} alt={t("Subscriptions")} />
        </div>

        <h3>
          {t("Subscribe to")} {plan.name}
        </h3>
      </div>

      <div>
        <h4>{t("Subscription features")}:</h4>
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

export default Plan
