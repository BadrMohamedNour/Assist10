import { useState } from "react"

// Components
import Image from "next/image"
import Success from "./doneModal"
import { Button, Modal } from "antd"
import ButtonS2 from "@/components/tools/buttons/buttonS2"

// Icons
import hang from "../../../../../../../public/icons/hangIcon.svg"

// Hooks
import { getProvider } from "@/utils/getProvider"
import { useTranslations } from "next-intl"
import { useDispatch } from "react-redux"

// Types
import { AppDispatch } from "@/store/store"

// Thunks
import { suspenseCouponThunk } from "@/store/slices/provider/providerSlice"

const HangModal: React.FC = (): JSX.Element => {
  const t = useTranslations("Common")

  const [showConfirm, setShowConfirm] = useState(false)
  const [showDone, setShowDone] = useState(false)

  const AProvider = getProvider()

  const dispatch = useDispatch<AppDispatch>()

  const suspenseCouponHandler = () => {
    dispatch(suspenseCouponThunk({ id: 1, email: AProvider.email })).then(() => {
      setShowConfirm(false)
      setShowDone(true)
    })
  }
  return (
    <>
      <ButtonS2 title={t("Suspend Ad")} onclick={() => setShowConfirm(true)} />

      <Modal title={false} footer={false} open={showConfirm} className="modalS4" centered>
        <div className="content flexColumn">
          <div className="icon">
            <Image src={hang} alt={t("Suspend")} />
          </div>
          <h4>{t("Are you sure you want to suspend the coupon?")}</h4>
          <div className="actions flexCenter">
            <Button onClick={suspenseCouponHandler} className="hang">
              {t("Suspend")}
            </Button>
            <Button onClick={() => setShowConfirm(false)}>{t("Cancel")}</Button>
          </div>
        </div>
      </Modal>

      <Success showDone={showDone} status="hanged" />
    </>
  )
}

export default HangModal
