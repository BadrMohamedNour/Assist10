import { useEffect } from "react"

// Components
import Image from "next/image"
import { Modal } from "antd"

// Icons
import success from "../../../../../../../public/icons/successIconS2.svg"
import failed from "../../../../../../../public/icons/failedIconS2.svg"
import hanged from "../../../../../../../public/icons/heangIconS1.svg"

// Hooks
import { useTranslations } from "next-intl"

const Success: React.FC<{ showDone: boolean; status: string }> = ({ showDone, status }): JSX.Element => {
  const t = useTranslations("Common")

  useEffect(() => {
    if (showDone) {
      const timer = setTimeout(() => {
        window.location.reload()
      }, 2000)

      return () => clearTimeout(timer) // Cleanup function
    }
  }, [showDone])

  return (
    <Modal title={false} footer={false} open={showDone} className="modalS4" centered>
      <div className="content flexColumn">
        {status === "edit" ? (
          <>
            <div className="icon">
              <Image src={success} alt={t("Modified successfully")} />
            </div>
            <div>
              <h4>{t("Modified successfully")}</h4>
            </div>
          </>
        ) : status === "deletion" ? (
          <>
            <div className="icon">
              <Image src={failed} alt={t("Deleted successfully")} />
            </div>
            <div>
              <h4>{t("Deleted successfully")}</h4>
            </div>
          </>
        ) : (
          <>
            <div className="icon">
              <Image src={hanged} alt={t("Suspended successfully")} />
            </div>
            <div>
              <h4>{t("Suspended successfully")}</h4>
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}

export default Success
