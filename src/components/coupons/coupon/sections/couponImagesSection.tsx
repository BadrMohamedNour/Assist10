"use client"

import { useState } from "react"

// Import Swiper styles
import "swiper/css/thumbs"

// Components
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"

// Icons
import chvronRight from "../../../../../public/icons/chvronRightIcon.svg"
import chvronLeft from "../../../../../public/icons/chvronLeftIcon.svg"

// Import required modules
import { FreeMode, Navigation, Thumbs } from "swiper/modules"

// Import Swiper type
import { Swiper as SwiperInstance } from "swiper"
import { CouponPageProps } from "@/utils/types"

// Hooks
import { useTranslations } from "next-intl"

const CouponImagesSection: React.FC<{ coupon: CouponPageProps }> = ({ coupon }): JSX.Element => {
  const t = useTranslations("Coupons")

  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperInstance | null>(null)

  return (
    <div className="couponImagesSection">
      <Swiper
        className="slide-lg"
        spaceBetween={0}
        navigation={{
          nextEl: `.swiper-button-next`,
          prevEl: `.swiper-button-prev`,
        }}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[Navigation, Thumbs]}
      >
        {coupon?.images.map(
          (image: string, i: number) =>
            image && (
              <SwiperSlide key={i}>
                <div className="slide">
                  <Image src={image} alt={`image_${i}`} fill={true} />
                </div>
              </SwiperSlide>
            )
        )}
      </Swiper>
      <Swiper
        className="slide-sm"
        onSwiper={setThumbsSwiper}
        breakpoints={{ 0: { slidesPerView: 2, spaceBetween: 10 } }}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
      >
        {coupon?.images.map(
          (image: string, i: number) =>
            image && (
              <SwiperSlide key={i}>
                <div className="slide">
                  <Image src={image} alt={`image_${i}`} fill={true} />
                </div>
              </SwiperSlide>
            )
        )}
      </Swiper>

      <div className="swiper-button-prev">
        <Image src={chvronRight} alt={t("Previous")} />
      </div>
      <div className="swiper-button-next">
        <Image src={chvronLeft} alt={t("Next")} />
      </div>
    </div>
  )
}

export default CouponImagesSection
