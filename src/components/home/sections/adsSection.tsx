"use client"

// Components
import { Swiper, SwiperSlide } from "swiper/react"
import Advertisement from "@/components/tools/advertisement/advertisement"

// Hooks
import { Pagination, Autoplay } from "swiper/modules"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"

// Thunks
import { getBanners } from "@/store/slices/banners/bannersSlice"

// Types
import { AppDispatch } from "@/store/store"

const AdsSection = () => {
  const { banners } = useSelector((state: any) => state.banners)

  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    dispatch(getBanners())
  }, [])

  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      breakpoints={{ 100: { slidesPerView: 1 } }}
      spaceBetween={0}
      pagination={{ clickable: true }}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
    >
      {banners?.Home?.map((banner: any) => (
        <SwiperSlide key={banner.id}>
          <Advertisement url={banner.url} imagePath={banner.image} text="" className="sm" />
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

export default AdsSection
