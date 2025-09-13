"use client"

// Components
import Image from "next/image"
import ButtonS2 from "@/components/tools/buttons/buttonS2"

// Icons
import succces from "../../../../../public/icons/successIconS2.svg"
import failed from "../../../../../public/icons/failedIconS2.svg"

// Hooks
import { useTranslations } from "next-intl"
import { useParams, useRouter } from "next/navigation"

// Types
import { StepProps } from "@/utils/types"

const PaymentStatusComponent: React.FC<StepProps> = ({ prev, next }) => {
  const t = useTranslations("Providers")

  const { status } = useParams()
  const router = useRouter()

  const goTo = (path: string) => {
    router.push(path)
  }

  return status === "success" ? (
    <div className="status">
      <div className="icon">
        <Image src={succces} alt="success" />
      </div>
      <h2>{t("Payment completed successfully")}</h2>
      <p>{t("pending")}</p>
      <div className="actions flexCenter">
        <ButtonS2 title={t("Track your ads")} onclick={() => goTo("/providers/coupons")} />
      </div>
    </div>
  ) : (
    <div className="status">
      <div className="icon">
        <Image src={failed} alt="success" />
      </div>
      <h2>{t("Error in payment process")}</h2>
      <p>{t("Payment was not made due to a process error")}</p>
      <div className="actions flexCenter">
        <ButtonS2 title={t("Return to payment page")} onclick={prev} />
      </div>
    </div>
  )
}

export default PaymentStatusComponent
