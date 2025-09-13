import { useState } from "react"

// Icons
import confirm from "../../../../../public/icons/confirmIcon.svg"
import close from "../../../../../public/icons/closeIcon.svg"

// Components
import Image from "next/image"
import { Modal } from "antd"
import ButtonS2 from "@/components/tools/buttons/buttonS2"

// Hooks
import { useTranslations } from "next-intl"
import { useDispatch } from "react-redux"

// Types
import { Subscription } from "@/utils/types"
import { AppDispatch } from "@/store/store"

// Thunks
import { addSubscriptionsThunk } from "@/store/slices/subscriptions/subscriptionsSlice"

const ConfirmModal: React.FC<{ disabled?: boolean; subscription: Subscription }> = ({ disabled, subscription }) => {
  const t = useTranslations("Subscriptions")

  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)

  const dispatch = useDispatch<AppDispatch>()

  const onFinish = () => {
    setLoading(true)

    dispatch(
      addSubscriptionsThunk({
        package_id: subscription.package_id,
        payment_method: "cash",
        fees: subscription.fees,
        duration: subscription.duration,
      })
    ).finally(() => {
      setLoading(false)
      setShowConfirm(false)
    })
  }

  return (
    <>
      <ButtonS2 title={t("Renew Subscription")} onclick={() => setShowConfirm(true)} disabled={disabled} />

      <Modal
        width={542}
        className="modalS2"
        title={null}
        footer={null}
        centered
        open={showConfirm}
        onCancel={() => setShowConfirm(false)}
      >
        <div>
          <div className="head">
            <button onClick={() => setShowConfirm(false)}>
              <Image src={close} alt={t("Close")} />
            </button>
          </div>
          <div className="content">
            <div className="icon">
              <Image src={confirm} alt={t("Confirm")} />
            </div>
            <div className="date">
              <span>{t("Expiry date")}:</span>
              <span>{subscription?.end_date}</span>
            </div>
            {subscription?.duration === "yearly" ? (
              <p>{t("Do you want to add another year?")}</p>
            ) : (
              <p>{t("Do you want to add another month?")}</p>
            )}
            <ButtonS2 title={t("Subscribe now")} onclick={onFinish} loading={loading} />
          </div>
        </div>
      </Modal>
    </>
  )
}

export default ConfirmModal
