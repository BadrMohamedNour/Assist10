// Components
import Image from "next/image"

// Images
import logoS2 from "../../../../public/images/loginLogo.svg"

// Hooks
import { useTranslations } from "next-intl"

const BannerSection: React.FC = (): JSX.Element => {
  const t = useTranslations("Login")

  return (
    <div className="banner flexColumn">
      <div className="img">
        <Image src={logoS2} alt={t("Assist 10")} />
      </div>
      <p>{t("Unleash your passion for football, anytime, anywhere!")}</p>
    </div>
  )
}

export default BannerSection
