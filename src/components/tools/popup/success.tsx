// Components
import { Modal } from "antd"
import Image from "next/image"

// Icons
import succcesIcon from "../../../../public/icons/succcesIcon.svg"

// Types
import { PopUpProps } from "@/utils/types"

// Hooks
import { useTranslations } from "next-intl"

const Success: React.FC<PopUpProps> = ({ title, description, showPopUp, closePopUp, height, width }) => {
  const t = useTranslations("Forms")

  return (
    <Modal
      title={false}
      footer={false}
      centered
      open={showPopUp}
      onOk={closePopUp}
      onCancel={closePopUp}
      className="popUp"
      height={height}
      width={width}
    >
      <div>
        <div className="icon">
          <Image src={succcesIcon} alt={t("Success")} />
        </div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </Modal>
  )
}

export default Success
