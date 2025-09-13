import { useState } from "react"

// Icons
import chevronDown from "../../../../../public/icons/chevronDown.svg"

// Components
import Image from "next/image"
import ConfirmModal from "./confirmModal"

// Hooks
import { useTranslations } from "next-intl"

// Types
import { Subscriptions } from "@/utils/types"

const Details: React.FC<{ disabled?: boolean; subscriptions: Subscriptions }> = ({ disabled, subscriptions }) => {
  const t = useTranslations("Subscriptions")

  const [showPayments, setShowPayments] = useState(false)

  const isExpired = subscriptions?.[0]?.end_date ? new Date(subscriptions[0].end_date) < new Date() : false

  return (
    <div className="details">
      <h2>{t("Subscription details")}</h2>
      <ul className="basic">
        <li>
          <span>{t("Subscription type")}:</span>
          <span>
            {subscriptions?.[0]?.name}/ {subscriptions?.[0]?.duration === "yearly" ? t("Yearly") : t("Monthly")}
          </span>
        </li>
        <li>
          <span>{t("Subscription value")}:</span>
          <span>{subscriptions?.[0].fees} $</span>
        </li>
        <li>
          <span>{t("Expiry date")}:</span>
          {isExpired ? (
            <span className="inActive">{t("Subscription has expired")}</span>
          ) : (
            <span>{subscriptions?.[0]?.end_date}</span>
          )}
        </li>
      </ul>

      <ConfirmModal disabled={disabled} subscription={subscriptions[0]} />

      <div>
        <div className={`payments ${showPayments ? "open" : ""}`}>
          <h3>{t("Payment date")}:</h3>
          <ul>
            {subscriptions?.map((subscription: any, i) => (
              <li className={i == 0 ? "active" : ""}>
                <div className="flexBetween">
                  <span>{subscription?.end_date}</span>
                  <span className="price">{subscription?.fees} $</span>
                </div>
                <div className="type flexCenter">
                  <span>{t("Subscription type")}:</span>
                  <span>{subscription?.duration === "yearly" ? t("Yearly") : t("Monthly")}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <button
          className={`paymentsBtn flexCenter ${showPayments ? "open" : ""} `}
          onClick={() => setShowPayments((prev) => !prev)}
        >
          <span>{showPayments ? t("Close") : t("View your payments")}</span>
          <Image src={chevronDown} alt={t("View your payments")} />
        </button>
      </div>
    </div>
  )
}

export default Details
