"use client"

import { useState } from "react"

// Components
import Image from "next/image"
import { Modal } from "antd"
import ButtonS2 from "@/components/tools/buttons/buttonS2"
import ViewModal from "./viewModal"

// Icons
import closeIcon from "../../../../../../public/icons/closeIcon.svg"

// Types
import { CouponPageProps, Packages } from "@/utils/types"
import Plans from "@/components/tools/plans/plans"

// Hooks
import { useRouter } from "next/navigation"
import Cookies from "js-cookie"
import { useTranslations } from "next-intl"

interface SubscribeModalProps {
  coupon: CouponPageProps
  packages: Packages
}

const SubscribeModal: React.FC<SubscribeModalProps> = ({ coupon, packages }) => {
  const t = useTranslations("Coupons")

  const [isViewModalVisible, setViewModalVisible] = useState(false)
  const [isSubscribeModalVisible, setSubscribeModalVisible] = useState(false)

  const router = useRouter()
  const isAuthenticated = Boolean(Cookies.get("AToken"))

  const handleCouponClick = () => {
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    if (!coupon?.is_subscribed && coupon?.active_subscribed) {
      setSubscribeModalVisible(true)
    } else {
      setViewModalVisible(true)
    }
  }

  const renderButtonLabel = () => {
    switch (coupon?.coupon_status) {
      case 0:
        return t("Scan discount coupon")
      case 1:
        return t("View discount coupon")
      default:
        return t("Repurchase Coupon")
    }
  }

  console.log(coupon)

  return (
    <>
      {/* Coupon Action Button */}
      <ButtonS2 title={renderButtonLabel()} onclick={handleCouponClick} />

      {/* Subscription Modal */}
      <Modal
        width={400}
        className="modalS1"
        title={null}
        footer={null}
        centered
        open={isSubscribeModalVisible}
        onCancel={() => setSubscribeModalVisible(false)}
      >
        <div className="head flexCenter">
          <button onClick={() => setSubscribeModalVisible(false)}>
            <Image src={closeIcon} alt={t("Close")} />
          </button>
          <h4>{t("Subscribe to get the coupon")}</h4>
        </div>

        <Plans packages={packages} />
      </Modal>

      {/* View Popup */}
      <ViewModal showPopUp={isViewModalVisible} closePopUp={() => setViewModalVisible(false)} coupon={coupon} />
    </>
  )
}

export default SubscribeModal
