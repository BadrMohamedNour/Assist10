// Components
import Link from "next/link"
import Image from "next/image"
import ButtonS1 from "../../tools/buttons/buttonS1"

// Icons
import clockIcon from "../../../../public/icons/clockIconS2.svg"

// Hooks
import { useTranslations } from "next-intl"
import { Favorite } from "@/components/tools/favorite/favorite"

// Types
import { Coupon } from "@/utils/types"

const CouponsSection: React.FC<{ coupons: Coupon[] }> = ({ coupons }): JSX.Element => {
  const t = useTranslations("Common")

  return (
    <section className="sidebarS1 mb-16">
      <div className="head flexBetween">
        <h6>{t("Coupons")}</h6>

        <ButtonS1 path="/coupons" />
      </div>

      <div className="flexColumn gap-12">
        {coupons.map((item: Coupon) => (
          <Link href={`/coupons/${item.id}`} className="coupon" key={item.id}>
            <div className="img">
              <Favorite is_favourite={item.is_favourite} id={item.id} />

              <Image src={item.image} alt={t("Coupon")} fill={true} />
            </div>

            <div className="info flexColumn">
              <div className="provider flexCenter">
                <span className="providerLogo">
                  <Image src={item.provider_image} alt={item.provider_name} fill={true} />
                </span>
                <span className="provider_name">{item.provider_name}</span>
              </div>
              <div className="priceSection flexCenter">
                <span className="price">
                  {item.price} {t("SAR")}
                </span>
                <span className="oldPrice">
                  {item.price_before} {t("SAR")}
                </span>
                {item.discount !== "0%" && <span className="discount">{item.discount}</span>}
              </div>
              <div className="time flexCenter">
                <Image src={clockIcon} alt={t("Time")} />
                <span>{item.timer}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default CouponsSection
