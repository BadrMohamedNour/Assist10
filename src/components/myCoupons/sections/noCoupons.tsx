// Components
import Image from "next/image"
import ButtonS2 from "@/components/tools/buttons/buttonS2"

// Icons
import noCoupons from "../../../../public/images/noCoupons.svg"

// Hooks
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"

const NoCoupons: React.FC<{ type: string }> = ({ type }) => {
  const t = useTranslations("MyCoupons")

  const router = useRouter()

  const goBack = () => {
    router.push("/coupons")
  }

  return type == "1" ? (
    <div className="noCoupons">
      <div className="icon">
        <Image src={noCoupons} alt={t("No Results")} />
      </div>
      <p>{t("You do not have coupons")}</p>
    </div>
  ) : (
    <div className="noCoupons">
      <div className="icon">
        <Image src={noCoupons} alt={t("No Results")} />
      </div>
      <p>{t("There are no favorite coupons")}</p>
      <ButtonS2 title={t("Coupons")} onclick={goBack} />
    </div>
  )
}

export default NoCoupons
