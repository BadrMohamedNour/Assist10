import { useState } from "react"
import Image from "next/image"

// Components
import { Modal } from "antd"
import ButtonS2 from "@/components/tools/buttons/buttonS2"
import Success from "@/components/tools/popup/success"

// Icons
import failedIcon from "../../../../../../public/icons/failedIcon.svg"
import trashIcon from "../../../../../../public/icons/trashIcon.svg"
import closeIcon from "../../../../../../public/icons/closeIcon.svg"

// Hooks
import axios from "@/lib/axios"
import Cookies from "js-cookie"
import { useTranslations } from "next-intl"

const DeleteModal: React.FC = () => {
  const t = useTranslations("Profile")

  const [showPopUp, closePopUp] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const deleteHandler = () => {
    closePopUp(false)
    axios.get("/account/delete").then(() => {
      setShowSuccess(true)
      Cookies.remove("AToken")
      Cookies.remove("AUser")
      window.location.href = "/"
    })
  }
  return (
    <>
      <button onClick={() => closePopUp(true)} className="removeBtn flexCenter" type="button">
        <Image src={trashIcon} alt={t("Delete")} />
        <span>{t("Delete account")}</span>
      </button>
      <Modal
        title={false}
        footer={false}
        centered
        open={showPopUp}
        onOk={() => closePopUp(false)}
        onCancel={() => closePopUp(false)}
        height={350}
        width={542}
        className="deletePopUp"
      >
        <div className="head">
          <button onClick={() => closePopUp(false)}>
            <Image src={closeIcon} alt={t("Close")} />
          </button>
        </div>
        <div className="body">
          <div className="icon">
            <Image src={failedIcon} alt={t("Success")} />
          </div>
          <h2>{t("Do you want to delete the account?")}</h2>
        </div>
        <div className="actions flexCenter">
          <ButtonS2 title={t("Delete")} onclick={deleteHandler} />
          <ButtonS2 title={t("Cancel")} onclick={() => closePopUp(false)} />
        </div>
      </Modal>

      <Success
        title={t("Account deleted")}
        showPopUp={showSuccess}
        closePopUp={() => setShowSuccess(false)}
        height={224}
        width={542}
      />
    </>
  )
}

export default DeleteModal
