// Icons
import succcesIcon from "../../../../public/icons/successIconS2.svg"

// Components
import Image from "next/image"
import ButtonS2 from "@/components/tools/buttons/buttonS2"

// Hooks
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"

const Success: React.FC = () => {
  const t = useTranslations("Providers")

  const router = useRouter()

  const goTo = (path: string) => {
    router.push(path)
  }
  return (
    <div className="success flexColumn">
      <div className="icon">
        <Image src={succcesIcon} alt={t("Success")} />
      </div>
      <h2>{t("Confirmed successfully")}</h2>
      <p>{t("The advertisement will be uploaded as soon as possible")}</p>
      <div className="actions flexCenter">
        <ButtonS2 title={t("Track your ads")} onclick={() => goTo("/my-coupons")} />
      </div>
    </div>
  )
}

export default Success
