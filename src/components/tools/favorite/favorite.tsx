"use client"

// Components
import Image from "next/image"

// Icons
import favorite from "../../../../public/icons/favIcon.svg"
import isFavorite from "../../../../public/icons/isFav.svg"

// Hooks
import Cookies from "js-cookie"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { useTranslations } from "next-intl"

// Types
import { AppDispatch } from "@/store/store"

// Thunks
import { toggleFavoriteThunk } from "@/store/slices/coupons/couponSlice"

export const Favorite: React.FC<{ id: string | number; is_favourite: boolean }> = ({ id, is_favourite }) => {
  const t = useTranslations("Common")

  const isAuth = Cookies.get("AToken")

  const [isFav, setIsFav] = useState(is_favourite)
  const dispatch: AppDispatch = useDispatch()

  const handleToggleFavorite = (event: React.MouseEvent, type: string) => {
    event.stopPropagation()
    event.preventDefault()
    setIsFav((prevState) => !prevState)
    dispatch(toggleFavoriteThunk({ type: type, id: id })).then((res) => {})
  }

  return isAuth ? (
    <button className="isFav" onClick={(e) => handleToggleFavorite(e, isFav ? "remove" : "add")}>
      {isFav ? <Image src={isFavorite} alt={t("Favorites")} /> : <Image src={favorite} alt={t("Favorites")} />}
    </button>
  ) : null
}
