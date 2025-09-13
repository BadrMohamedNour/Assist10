"use client"

import Image from "next/image"

import style from "./styles/coupons.module.scss"

// Components
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation } from "swiper/modules"
import Coupon from "./coupon/coupon"

// Types
import { CouponsProps } from "@/utils/types"

// Icons
import prev from "../../../../public/icons/backArrowIcon.svg"

// Hooks
import { useTranslations } from "next-intl"

const CouponsSlider: React.FC<CouponsProps> = ({ coupons, slidesPerView, spaceBetween, index = 1 }): JSX.Element => {
  const t = useTranslations("Coupons")

  const showNavigation = coupons.length > 4

  return (
    <section className={style.coupons}>
      <div className="slider">
        <Swiper
          key={index}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 2.5 },
            1000: { slidesPerView: 3 },
            1400: { slidesPerView: slidesPerView },
          }}
          spaceBetween={spaceBetween}
          navigation={
            showNavigation
              ? {
                  nextEl: `.swiper-button-next-${index}`,
                  prevEl: `.swiper-button-prev-${index}`,
                }
              : false
          }
          modules={[Autoplay, Navigation]}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
        >
          {coupons?.map((coupon, i) => (
            <SwiperSlide key={i}>
              <Coupon {...coupon} />
            </SwiperSlide>
          ))}
        </Swiper>

        {showNavigation && (
          <>
            <div className={`swiper-button-prev-${index}`}>
              <Image src={prev} alt={t("Previous")} />
            </div>
            <div className={`swiper-button-next-${index}`}>
              <Image src={prev} alt={t("Next")} />
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default CouponsSlider
