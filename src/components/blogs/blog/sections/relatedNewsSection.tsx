"use client"

// Style
import "swiper/css"

// Components
import { Swiper, SwiperSlide } from "swiper/react"

import News from "@/components/tools/news/news"

// Hooks
import { useTranslations } from "next-intl"

const RelatedNewsSection: React.FC<{ news: any }> = ({ news }) => {
  const t = useTranslations("News")

  return (
    <section className="relatedNews">
      <h4>{t("Related News")}</h4>

      <div>
        <Swiper
          className="mySwiper"
          breakpoints={{
            0: { slidesPerView: 3, spaceBetween: 16 },
            1200: { slidesPerView: 4, spaceBetween: 16 },
          }}
        >
          {news.map((item: any) => (
            <SwiperSlide key={item.id}>
              <News {...item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default RelatedNewsSection
