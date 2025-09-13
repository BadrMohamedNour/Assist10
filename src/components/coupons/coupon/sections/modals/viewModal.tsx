// Hooks
import Cookies from "js-cookie"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { useTranslations } from "next-intl"

// Components
import Link from "next/link"
import Image from "next/image"
import { Modal } from "antd"
import Success from "@/components/tools/popup/success"
import ButtonS2 from "@/components/tools/buttons/buttonS2"

// Icons
import closeIcon from "../../../../../../public/icons/closeIcon.svg"
import shareIcon from "../../../../../../public/icons/shareIcon.svg"
import clipboardIcon from "../../../../../../public/icons/clipboardIcon.svg"

// Types
import { CouponPageProps, PopUpProps } from "@/utils/types"
import type { AppDispatch } from "@/store/store"

// Thunks
import { generateUrlThunk, purchaseCouponThunk, rePurchaseCouponThunk } from "@/store/slices/coupons/couponSlice"

type ViewModalProps = PopUpProps & {
  coupon: CouponPageProps
}

const ViewModal: React.FC<ViewModalProps> = ({ showPopUp, closePopUp, coupon }) => {
  const t = useTranslations("Coupons")

  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [isSuccessPopupVisible, setSuccessPopupVisible] = useState(false)

  const dispatch = useDispatch<AppDispatch>()

  // Parse user data from cookies
  const user = (() => {
    const userCookie = Cookies.get("AUser")
    return userCookie ? JSON.parse(userCookie) : null
  })()

  const handlePurchaseCoupon = async () => {
    if (!user) return

    setLoading(true)

    try {
      if (coupon?.coupon_status === 0) {
        const response = await dispatch(generateUrlThunk({ id: coupon.id, email: user.email })).unwrap()

        const purchaseData = {
          url: response.data.data.url,
          email: user.email,
        }

        await dispatch(purchaseCouponThunk(purchaseData))
      } else {
        const purchaseData = {
          url: coupon.discount_url,
          email: user.email,
        }

        await dispatch(rePurchaseCouponThunk(purchaseData))
      }

      setSuccessPopupVisible(true)
    } catch (error) {
      console.error("Error purchasing coupon:", error)
    } finally {
      setLoading(false)
      closePopUp()
    }
  }

  const handleCopyToClipboard = () => {
    if (coupon?.discount_url) {
      navigator.clipboard.writeText(coupon.discount_url)
      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 2000) // Reset "copied" state after 2 seconds
    }
  }

  const renderButtonAction = () => {
    if (coupon?.coupon_status === 0 || coupon?.coupon_status === 2) {
      return handlePurchaseCoupon
    }
    return closePopUp
  }

  return (
    <>
      <Modal
        width={470}
        className="modalS1"
        title={false}
        footer={false}
        centered
        open={showPopUp}
        onCancel={closePopUp}
      >
        <div className="head flexCenter">
          <button onClick={closePopUp}>
            <Image src={closeIcon} alt={t("Close")} />
          </button>
          <h4>{t("Coupon Link")}</h4>
        </div>

        <section className="clipBoard flexBetween">
          <div className="flexCenter">
            <button className="flex" onClick={handleCopyToClipboard}>
              <Image src={clipboardIcon} alt={t("Copy")} />
            </button>
            {copied && <span>{t("Copied")}</span>}
          </div>
          <p>{coupon?.discount_url}</p>
        </section>

        <div className="actions">
          <ButtonS2 title={t("Done")} onclick={renderButtonAction()} loading={loading} />

          <Link className="flexCenter" href={`/client/${coupon.discount_url}`}>
            <Image src={shareIcon} alt={t("Share link")} />
            <span>{t("Share link")}</span>
          </Link>
        </div>
      </Modal>

      {/* Success Popup */}
      <Success
        showPopUp={isSuccessPopupVisible}
        closePopUp={() => setSuccessPopupVisible(false)}
        title={t("Coupon purchased")}
        height={224}
        width={368}
      />
    </>
  )
}

export default ViewModal
