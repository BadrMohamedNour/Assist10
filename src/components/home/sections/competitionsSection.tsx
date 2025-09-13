"use client"

// Components
import Image from "next/image"
import ButtonS1 from "../../tools/buttons/buttonS1"
import { Swiper, SwiperSlide } from "swiper/react"

// Icons
import clock from "../../../../public/icons/clockIcon.svg"

// Types
import { AppDispatch } from "@/store/store"
import { Competition } from "@/utils/types"

// Hooks
import { useDispatch } from "react-redux"
import { useEffect } from "react"
import { Pagination, Autoplay } from "swiper/modules"
import { useTranslations } from "next-intl"

// Thunks
import { getMatchCompetition } from "@/store/slices/competitions/competitionsSlice"

const CompetitionsSection: React.FC<{ compititions: Competition[] }> = ({ compititions }): JSX.Element | null => {
  const t = useTranslations("Common")

  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    dispatch(getMatchCompetition())
  }, [])

  // Check if any competition round has a reason_of_stoppage not null

  return compititions.length > 0 ? (
    <section className="sidebarS1 mb-16">
      <div className="head flexBetween">
        <h6>{t("Current Competitions")}</h6>

        <ButtonS1 path="/competitions" />
      </div>

      <Swiper
        breakpoints={{
          0: { slidesPerView: 1 },
        }}
        speed={1000}
        spaceBetween={10}
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
      >
        {compititions.map((competition: any) => (
          <SwiperSlide key={competition.id}>
            <div className="matchCard">
              <div className={`head ${competition.voted ? "stopped" : ""}`}>
                <img src={competition.image} />

                {competition.voted && <div className="layer"></div>}
              </div>
              <div className="footer flexCenter">
                <div className="flexCenter">
                  <Image src={clock} alt={t("Time")} />
                  <span>{competition.formatted_date}</span>
                  <span className="time">{competition.formatted_time}</span>
                </div>
                <div className="flexCenter">
                  <span>{t("Number of predictions")}:</span>
                  <span className="count">{competition.voters}</span>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  ) : null
}

export default CompetitionsSection
