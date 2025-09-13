"use client"

import { useEffect, useState } from "react"

// Style
import style from "./styles/mycouponsComponent.module.scss"

// Components
import CouponsSection from "./sections/couponsSection"
import { Tabs, TabsProps } from "antd"

// Hooks
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"

// Types
import type { AppDispatch } from "@/store/store"

// Thunks
import { getMyCoupons, getMyFavorites } from "@/store/slices/coupons/couponsSlice"

const MyCouponsComponent: React.FC = () => {
  const t = useTranslations("MyCoupons")

  const [type, setType] = useState("1")
  const dispatch = useDispatch<AppDispatch>()

  const { myCoupons, loading } = useSelector((state: { coupons: any }) => state.coupons)

  const onChange = (key: string) => {
    setType(key)
    if (key == "1") {
      dispatch(getMyCoupons())
    } else {
      dispatch(getMyFavorites())
    }
  }

  const items: TabsProps["items"] = [
    {
      key: "1",
      label: t("My coupons"),
      children: <CouponsSection type={type} coupons={myCoupons} loading={loading} />,
    },
    {
      key: "2",
      label: t("Favorites"),
      children: <CouponsSection type={type} coupons={myCoupons} loading={loading} />,
    },
  ]

  useEffect(() => {
    dispatch(getMyCoupons())
  }, [])

  return (
    <main className={`${style.myCouponsComponent} container`}>
      <section className="pageHead">
        <h1>{t("My coupons")}</h1>
      </section>

      <Tabs defaultActiveKey="1" centered items={items} onChange={onChange} />
    </main>
  )
}

export default MyCouponsComponent
