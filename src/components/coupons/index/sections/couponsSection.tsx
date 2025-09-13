"use client"

import { useEffect, useState } from "react"

// Components
import Image from "next/image"
import Filter from "./filter/filter"
import CouponsSlider from "@/components/tools/coupons/coupons"
import Loading from "@/components/tools/loading/loading"
import LocationPermission from "@/components/tools/locationPermission/locationPermission"

// Icons
import searchIconsS2 from "../../../../../public/icons/searchIconsS2.svg"
import NoData from "@/components/tools/noData/noData"

// Hooks
import Cookies from "js-cookie"
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"

// Utils
import { getCountryFromCoords } from "@/utils/getCurrentCountry"

// Types
import { Location } from "@/utils/types"
import type { AppDispatch } from "@/store/store"

// Thunks
import { getCoupons, setFilterForm, reset } from "@/store/slices/coupons/couponsSlice"

const CouponsSection: React.FC = (): JSX.Element => {
  const t = useTranslations("Coupons")

  const [keyword, setKeyword] = useState("")
  const [country, setCountry] = useState<Location | any>()
  const [loading, seLoading] = useState(false)

  const { coupons } = useSelector((state: { coupons: any }) => state.coupons)
  const dispatch = useDispatch<AppDispatch>()

  const getLocation = async (location: Location) => {
    seLoading(true)
    const country = await getCountryFromCoords(location.lat, location.lng, false)
    if (country) {
      setCountry(country)
      Cookies.set("country", country)
    }

    seLoading(false)
  }

  const areAllCategoriesEmpty =
    !coupons?.newest?.length && !coupons?.most_sold?.length && !coupons?.most_discount?.length

  const search = () => {
    dispatch(
      setFilterForm({
        keyword: keyword,
      })
    )
    dispatch(getCoupons())
  }

  useEffect(() => {
    if (Cookies.get("country")) {
      const country = Cookies.get("country")

      setCountry(country)
      dispatch(setFilterForm({ country_text: country }))
      seLoading(true)
      dispatch(getCoupons()).then(() => {
        seLoading(false)
      })
    }
  }, [Cookies.get("country")])

  useEffect(() => {
    return () => {
      dispatch(reset())
    }
  }, [])

  console.log(country)

  return (
    <>
      <section className="pageHead">
        <h1>{t("Coupons")}</h1>
        {country && (
          <div className="searchBoxFilter flexCenter">
            <Filter />
            <div className="searchBox flexCenter">
              <button className="flex" onClick={search}>
                <Image src={searchIconsS2} alt={t("Search")} />
              </button>
              <input
                type="text"
                placeholder={t("Search for a coupon")}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    search()
                  }
                }}
              />
            </div>
          </div>
        )}
      </section>

      <section className="flexColumn gap-32">
        {loading ? (
          <Loading />
        ) : country ? (
          areAllCategoriesEmpty ? (
            <NoData />
          ) : (
            <>
              {coupons?.newest?.length > 0 && (
                <div>
                  <h2>{t("Latest Coupons")}</h2>
                  <CouponsSlider coupons={coupons.newest} spaceBetween={20} slidesPerView={4} index={1} />
                </div>
              )}

              {coupons?.most_sold?.length > 0 && (
                <div>
                  <h2>{t("Most requested")}</h2>
                  <CouponsSlider coupons={coupons.most_sold} spaceBetween={20} slidesPerView={4} index={2} />
                </div>
              )}

              {coupons?.most_discount?.length > 0 && (
                <div>
                  <h2>{t("Most discounted coupons")}</h2>
                  <CouponsSlider coupons={coupons.most_discount} spaceBetween={20} slidesPerView={4} index={3} />
                </div>
              )}
            </>
          )
        ) : (
          <LocationPermission getLocation={getLocation} />
        )}
      </section>
    </>
  )
}

export default CouponsSection
