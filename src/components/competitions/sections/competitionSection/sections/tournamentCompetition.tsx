"use client"

import { useEffect } from "react"

// Components
import Image from "next/image"

import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination } from "swiper/modules"
import Loading from "@/components/tools/loading/loading"

// Icons
import stoppedIcon from "../../../../../../public/icons/stoppedIcon.svg"

// Hooks
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"

// Types
import type { AppDispatch } from "@/store/store"

// Thunks
import { getTournamentCompetition } from "@/store/slices/competitions/competitionsSlice"

const TournamentCompetition = () => {
  const t = useTranslations("Common")

  const dispatch = useDispatch<AppDispatch>()

  const { tournamentCompetition, loading } = useSelector((state: { competitions: any }) => state.competitions)

  useEffect(() => {
    dispatch(getTournamentCompetition())
  }, [])

  const disablePagination = tournamentCompetition[0]?.reason_of_stoppage

  return loading ? (
    <Loading />
  ) : (
    <Swiper
      slidesPerView={1}
      spaceBetween={0}
      modules={[Pagination]}
      pagination={!disablePagination && { clickable: true }}
      className="tournamentCompetition"
    >
      {tournamentCompetition[0]?.rounds?.map((competition: any) => (
        <SwiperSlide key={competition.id}>
          <div className="tournamentCompetitionContent">
            {competition.tour_stoppage && (
              <div className="layer">
                <div className="status flexCenter">
                  <Image src={stoppedIcon} alt={competition.reason_of_stoppage} />
                  <span>{competition.reason_of_stoppage}</span>
                </div>
              </div>
            )}

            <div className="bg">
              <div className="img">
                <Image src={competition.image} alt={competition.league_name} fill={true} />
              </div>
            </div>

            <div className="content flexBetween">
              <div>
                <div className="name">{competition.league_name}</div>
                <div className="round">
                  {t("Round")} {competition.league}
                </div>
              </div>

              <div className="expectations">
                {t("Number of predictions")}: {competition.expectations}
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

export default TournamentCompetition
