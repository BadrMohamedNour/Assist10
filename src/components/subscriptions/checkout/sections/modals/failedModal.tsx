// Icons
import failedIcon from "../../../../../../public/icons/failedIconS2.svg"

// Components
import Image from "next/image"
import { Modal } from "antd"
import ButtonS2 from "@/components/tools/buttons/buttonS2"

// Hooks
import { useTranslations } from "next-intl"

const Failed: React.FC<{ showFailed: boolean; setShowFailed: React.Dispatch<React.SetStateAction<boolean>> }> = ({
  showFailed,
  setShowFailed,
}) => {
  const t = useTranslations("Forms")

  return (
    <Modal width={542} title={false} footer={false} centered open={showFailed} className="popUp">
      <div className="icon">
        <Image src={failedIcon} alt={t("Failed")} />
      </div>
      <h2>{t("Payment Error")}</h2>
      <p>{t("Subscription not activated, please try again")}</p>
      <div className="actions flexCenter">
        <ButtonS2 title={t("Back to payment")} onclick={() => setShowFailed(false)} />
      </div>
    </Modal>
  )
}

export default Failed
