"use client"

import { useEffect } from "react"

// Components
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import Loading from "@/components/tools/loading/loading"

// Iocns
import clock from "../../../../../../public/icons/clockIcon.svg"
import stoppedIcon from "../../../../../../public/icons/stoppedIcon.svg"

//Hooks
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"

// Types
import type { AppDispatch } from "@/store/store"

// Thunks
import { getMatchCompetition } from "@/store/slices/competitions/competitionsSlice"

const MatchCompetition = () => {
  const t = useTranslations("Common")

  const dispatch = useDispatch<AppDispatch>()

  const { matchCompetition, loading } = useSelector((state: { competitions: any }) => state.competitions)

  useEffect(() => {
    dispatch(getMatchCompetition())
  }, [])

  return loading ? (
    <Loading />
  ) : (
    <Swiper
      breakpoints={{
        0: { slidesPerView: 2 },
        1061: { slidesPerView: 2.5 },
        1302: { slidesPerView: 3.1 },
      }}
      spaceBetween={16}
      modules={[Autoplay]}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
    >
      {matchCompetition.map((competition: any) => (
        <SwiperSlide key={competition.id}>
          <div className="match">
            <div className={`head ${competition.reason_of_stoppage ? "stopped" : ""}`}>
              <Image src={competition.image} alt={competition.match} fill={true} />

              {competition.reason_of_stoppage && <div className="layer"></div>}
            </div>
            <div className="footer flexCenter">
              {competition.reason_of_stoppage ? (
                <div className="status flexCenter">
                  <Image src={stoppedIcon} alt={competition.reason_of_stoppage} />
                  <span>{competition.reason_of_stoppage}</span>
                </div>
              ) : (
                <>
                  <div className="flexCenter">
                    <Image src={clock} alt={t("Time")} />
                    <span>{competition.completed_list.formatted_date}</span>
                    <span className="time">{competition.completed_list.formatted_time}</span>
                  </div>
                  <div className="flexCenter">
                    <span>{t("Number of predictions")}:</span>
                    <span className="count">{competition.voters}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

export default MatchCompetition
