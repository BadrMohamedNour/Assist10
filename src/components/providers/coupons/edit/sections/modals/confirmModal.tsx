import { useState } from "react"

// Components
import Link from "next/link"
import Image from "next/image"
import { Button, Modal } from "antd"

// Hooks
import { useTranslations } from "next-intl"
import { useDispatch } from "react-redux"
import { getProvider } from "@/utils/getProvider"

// Icons
import trash from "../../../../../../../public/icons/trashIconLg.svg"
import trashIcon from "../../../../../../../public/icons/trashIcon.svg"

// Types
import { AppDispatch } from "@/store/store"

// Thunks
import { removeCouponThunk } from "@/store/slices/provider/providerSlice"
import Success from "./doneModal"

const ConfirmModal: React.FC<{ id: string; warning: boolean }> = ({ id, warning }): JSX.Element => {
  const t = useTranslations("Common")

  const [showConfirm, setShowConfirm] = useState(false)
  const [showDone, setShowDone] = useState(false)

  const AProvider = getProvider()

  const dispatch = useDispatch<AppDispatch>()

  const deleteCouponHandler = () => {
    dispatch(removeCouponThunk({ id: id, email: AProvider.email })).then(() => {
      setShowConfirm(false)
      setShowDone(true)
    })
  }
  return (
    <>
      <button onClick={() => setShowConfirm(true)}>
        <Image src={trashIcon} alt={t("Delete")} />
      </button>

      <Modal title={false} footer={false} open={showConfirm} className="modalS4" centered>
        <div className="content flexColumn">
          <div className="icon">
            <Image src={trash} alt={t("Delete")} />
          </div>
          <div>
            <h4>{t("Are you sure you want to delete the coupon?")}</h4>
            {warning && (
              <div className="hint">
                <p>{t("Please note that you cannot refund advertising fees")}</p>
                <Link href="/">{t("See Terms and Conditions")}</Link>
              </div>
            )}
          </div>
          <div className="actions flexCenter">
            <Button onClick={deleteCouponHandler} className="confirm">
              {t("Delete")}
            </Button>
            <Button onClick={() => setShowConfirm(false)}>{t("Cancel")}</Button>
          </div>
        </div>
      </Modal>

      <Success showDone={showDone} status="deletion" />
    </>
  )
}

export default ConfirmModal
