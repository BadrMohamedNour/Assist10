"use client"

// Components
import { Swiper, SwiperSlide } from "swiper/react"
import Story from "./story/story"
import Loading from "@/components/tools/loading/loading"

// Types
import { AppDispatch } from "@/store/store"

// Hooks
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"

// Thunks
import { getStories } from "@/store/slices/home/homeSlice"

const Stories: React.FC = (): JSX.Element => {
  const { stories, storiesLoading } = useSelector((state: { home: any }) => state.home)

  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    dispatch(getStories())
  }, [])

  return (
    <section className="storiesSection">
      {storiesLoading ? (
        <Loading />
      ) : (
        <Swiper
          className="sliderS1"
          breakpoints={{ 100: { slidesPerView: 6.5 }, 991: { slidesPerView: 8 } }}
          spaceBetween={20}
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
