"use client"

import style from "./styles/stories.module.scss"

// Components
import { Swiper, SwiperSlide } from "swiper/react"
import Story from "./story/story"
import Loading from "@/components/tools/loading/loading"

// Types
import { StatusesProps } from "@/utils/types"

const Stories: React.FC<StatusesProps> = ({ stories, storiesLoading, slidesPerView, spaceBetween }): JSX.Element => {
  return (
    <section className="storiesSection">
      {storiesLoading ? (
        <Loading />
      ) : (
        <Swiper
          className="sliderS1"
          breakpoints={{ 100: { slidesPerView: 6.5 }, 991: { slidesPerView: slidesPerView } }}
          spaceBetween={spaceBetween}
        >
          {stories?.map((story: any) => (
            <SwiperSlide key={story.id}>
              <Story {...story} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>
  )
}

export default Stories
