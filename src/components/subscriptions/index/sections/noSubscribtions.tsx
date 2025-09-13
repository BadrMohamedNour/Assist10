// Components
import Image from "next/image"

// Images
import noSubscriptions from "../../../../../public/icons/noSubscriptions.svg"

// Hooks
import { useTranslations } from "next-intl"

const NoSubscribtions: React.FC = () => {
  const t = useTranslations("Subscriptions")

  return (
    <div className="noSubscriptions">
      <div className="icon">
        <Image src={noSubscriptions} alt={t("There are no subscriptions at the moment")} />
      </div>
      <p>{t("There are no subscriptions at the moment")}</p>
    </div>
  )
}

export default NoSubscribtions
