"use client"

import { useEffect, useState } from "react"

// Components
import Image from "next/image"
import { Modal } from "antd"
import { Swiper, SwiperSlide } from "swiper/react"
import ReactPlayer from "react-player"

// Icons
import play from "../../../../../../public/icons/playIcon.svg"
import close from "../../../../../../public/icons/closeIcon.svg"

// Hooks
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"

// Types
import type { AppDispatch } from "@/store/store"

// Thunks
import { getBanners } from "@/store/slices/banners/bannersSlice"

const Jury = () => {
  const t = useTranslations("Voting")

  const dispatch = useDispatch<AppDispatch>()

  const [showVideo, setshowVideo] = useState(false)
  const [src, setSrc] = useState("")

  const { banners, loading } = useSelector((state: { banners: any }) => state.banners)

  const closeHandler = () => {
    setSrc("")
    setshowVideo(false)
  }

  useEffect(() => {
    dispatch(getBanners())
  }, [])

  return (
    <>
      <Swiper
        breakpoints={{ 0: { slidesPerView: 1.2 }, 991: { slidesPerView: 1.4 }, 1100: { slidesPerView: 1.71 } }}
        spaceBetween={16}
        className="raceLg"
      >
        {banners?.Referees?.map((banner: any) => (
          <SwiperSlide key={banner.id}>
            <div
              onClick={() => {
                setSrc(banner?.url)
                setshowVideo(true)
              }}
              className="videoCard"
            >
              <div className="bg">
                <div className="img">
                  <Image src={banner.image} fill={true} alt={t("Jury")} />
                </div>
              </div>
              <span>
                <Image src={play} alt={t("Play")} />
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <Modal destroyOnClose title={false} footer={false} centered open={showVideo} className="videoModal">
        <div>
          <button className="close" onClick={closeHandler}>
            <Image src={close} alt={t("Close")} />
          </button>
          <div className="videoContainer">
            <ReactPlayer url={src} stopOnUnmount className={"video"} controls />
          </div>
        </div>
      </Modal>
    </>
  )
}

export default Jury
