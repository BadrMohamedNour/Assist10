// Style
import style from "./styles/coupon.module.scss"

// Components
import Link from "next/link"
import Image from "next/image"

// Icons
import clockIcon from "../../../../../public/icons/clockIconS2.svg"

// Types
import { CouponProps } from "@/utils/types"

// Hooks
import { useTranslations } from "next-intl"
import { Favorite } from "../../favorite/favorite"

const Coupon: React.FC<CouponProps> = ({
  id,
  title,
  image,
  provider_image,
  provider_name,
  price,
  price_before,
  discount,
  timer,
  is_favourite,
  currency,
}): JSX.Element => {
  const t = useTranslations("Common")

  return (
    <Link href={`/coupons/${id}`} className={style.coupon}>
      <div className="couponHead flexBetween">
        <div className="time flexCenter">
          <span>{timer}</span>
          <Image src={clockIcon} alt={t("Time")} />
        </div>

        <Favorite id={id} is_favourite={is_favourite} />
      </div>

      <div className="img">
        <Image src={image} alt={t("Coupon")} fill={true} />
      </div>

      <div className="info flexColumn">
        <h3>{title.length > 40 ? title.slice(0, 30) + "..." : title}</h3>
        <div className="flexCenter">
          <span className="providerLogo">
            <Image src={provider_image} alt={provider_name} fill={true} />
          </span>
          <span>{provider_name}</span>
        </div>
        <div className="flexCenter">
          <span className="price">
            {price} {currency}
          </span>
          <span className="oldPrice">
            {price_before} {currency}
          </span>
          {discount !== "0%" && <span className="discount">{discount}</span>}
        </div>
      </div>
    </Link>
  )
}

export default Coupon
