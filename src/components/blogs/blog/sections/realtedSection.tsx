"use client"

import Image from "next/image"

// Images & Icons
import screenshot2 from "../../../../../public/photos/screenshot2.png"

// Components
import NewsList from "@/components/tools/newsList/newsList"
import Advertisement from "@/components/tools/advertisement/advertisement"

// Hooks
import { useEffect } from "react"
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"

// Types
import { AppDispatch } from "@/store/store"

// Thunks
import { getBanners } from "@/store/slices/banners/bannersSlice"
import AdBanner from "@/components/tools/AdSense/AdBanner"

const RealtedSection: React.FC<{ newest: any }> = ({ newest }): JSX.Element => {
  const t = useTranslations("News")

  const { banners } = useSelector((state: any) => state.banners)

  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    dispatch(getBanners())
  }, [])

  return (
    <div className="realtedSection flexColumn">
      <AdBanner dataAdFormat="auto" dataFullWidthResponsive={true} dataAdSlot="4284247248" />
      <div className="screenshots flexColumn">
        {banners?.News?.length > 0 && (
          <Advertisement url={banners.News[0].url} text="" imagePath={banners.News[0].image} />
        )}
        <NewsList list={newest} title={t("Latest News")} path="/news/general" />
        <div className="screenshot">
          <Image src={screenshot2} alt="screenshot" />
        </div>
      </div>
    </div>
  )
}

export default RealtedSection
