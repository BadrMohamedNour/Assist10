"use client"

import { useEffect, useState } from "react"

// Style
import style from "./styles/search.module.scss"

// Components
import Image from "next/image"
import Link from "next/link"
import NoData from "../../tools/noData/noData"
import NewsSection from "../../tools/newsSection/newsSection"
import ButtonS2 from "../../tools/buttons/buttonS2"

// Icons
import backArrowIcon from "../../../../public/icons/backArrowIcon.svg"
import searchIconsS2 from "../../../../public/icons/searchIconsS2.svg"

// Hooks
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"

// Types
import { AppDispatch } from "@/store/store"

// Thunks
import { getNews, reset } from "@/store/slices/news/newsSlice"

const SearchComponent: React.FC = (): JSX.Element => {
  const t = useTranslations("News")

  const [keyword, setKeyword] = useState("")
  const { news } = useSelector((state: { news: any }) => state.news)

  const dispatch = useDispatch<AppDispatch>()

  const onChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    setKeyword(e.target.value)
  }

  const onSearch = () => {
    dispatch(getNews(keyword))
  }

  useEffect(() => {
    dispatch(reset())
  }, [])

  return (
    <main className={`${style.searchComponent} container`}>
      <section className="pageHead flexCenter">
        <div>
          <h1>{t("Search news")}</h1>
          <div className="searchBox flexCenter">
            <button className="flex" onClick={onSearch}>
              <Image src={searchIconsS2} alt={t("Search")} />
            </button>
            <input type="text" placeholder={t("Search")} value={keyword} onChange={onChange} />
          </div>
        </div>
        <Link href="/news">
          <Image src={backArrowIcon} alt={t("Back")} />
        </Link>
      </section>

      <div>
        {news.length > 0 ? (
          <div className="flexColumn gap-32">
            <NewsSection news={news} title={t("Search results")} />

            <ButtonS2 title={t("See more")} onclick={() => {}} />
          </div>
        ) : (
          <NoData />
        )}
      </div>
    </main>
  )
}

export default SearchComponent
