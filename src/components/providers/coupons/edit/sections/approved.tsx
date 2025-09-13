// Components
import Image from "next/image"

// Icons
import approved from "../../../../../../public/icons/approvedIcon.svg"

// Hooks
import { useTranslations } from "next-intl"

const Approved: React.FC = (): JSX.Element => {
  const t = useTranslations("Providers")

  return (
    <div className="approved flexCenter">
      <Image src={approved} alt={t("Approved, and will be displayed on time")} />
      <span>{t("Approved, and will be displayed on time")}</span>
    </div>
  )
}

export default Approved
