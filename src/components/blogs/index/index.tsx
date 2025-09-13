"use client"

// Style
import style from "./styles/newsComponent.module.scss"

// Components
import { Tabs } from "antd"
import Link from "next/link"
import Filter from "./sections/filter/filter"
import Stories from "./sections/stories/stories"
import LatestNewsSection from "./sections/latestNewsSection"
import MovementNewsSection from "./sections/movementNewsSection"

// Types
import { TabsProps } from "antd"
import { AppDispatch } from "@/store/store"

// Icons
import searchIcon from "../../../../public/icons/searchIcon.svg"
import Image from "next/image"
import ResultSection from "./sections/resultSection"

// Hooks
import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"
import { getNews, getStories } from "@/store/slices/news/newsSlice"
import { getBanners } from "@/store/slices/banners/bannersSlice"

const BlogsComponent: React.FC = (): JSX.Element => {
  const t = useTranslations("News")

  const [filtered, setFiltered] = useState(false)
  const dispatch = useDispatch<AppDispatch>()

  const { stories, storiesLoading } = useSelector((state: { news: any }) => state.news)

  useEffect(() => {
    dispatch(getNews(""))
    dispatch(getStories())
    dispatch(getBanners())
  }, [])

  const items: TabsProps["items"] = [
    {
      key: "1",
      label: t("Latest News"),
      children: <LatestNewsSection />,
    },
    {
      key: "2",
      label: t("Movement News"),
      children: <MovementNewsSection />,
    },
  ]

  return (
    <main className={`${style.newsComponent} container`}>
      <Stories stories={stories} storiesLoading={storiesLoading} slidesPerView={11.5} spaceBetween={20} />

      {filtered ? (
        <ResultSection filtered={filtered} setFiltered={setFiltered} />
      ) : (
        <Tabs
          centered
          defaultActiveKey="1"
          items={items}
          tabBarExtraContent={{
            left: (
              <div className="actions flexCenter">
                <Link href="/search" className="radiusBtn">
                  <Image src={searchIcon} alt={t("Search")} />
                </Link>

                <Filter filtered={filtered} setFiltered={setFiltered} />
              </div>
            ),
          }}
        />
      )}
    </main>
  )
}

export default BlogsComponent
