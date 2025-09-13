// Icons
import succcesIcon from "../../../../../../public/icons/successIconS2.svg"

// Components
import { Modal } from "antd"
import Image from "next/image"
import ButtonS2 from "@/components/tools/buttons/buttonS2"

// Hooks
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"

const Success: React.FC<{ showSuccess: boolean }> = ({ showSuccess }) => {
  const t = useTranslations("Forms")

  const router = useRouter()

  const goTo = (path: string) => {
    router.push(path)
  }

  return (
    <Modal width={542} title={false} footer={false} centered open={showSuccess} className="popUp">
      <div className="icon">
        <Image src={succcesIcon} alt={t("Success")} />
      </div>
      <h2>{t("Payment completed successfully")}</h2>
      <p>{t("You are now subscribed to the Premium monthly package")}</p>
      <div className="actions flexCenter">
        <ButtonS2 title={t("Coupon Page")} onclick={() => goTo("/profile/my-coupons")} />
        <ButtonS2 title={t("Subscription Details")} onclick={() => goTo("/profile/subscriptions")} />
      </div>
    </Modal>
  )
}

export default Success
