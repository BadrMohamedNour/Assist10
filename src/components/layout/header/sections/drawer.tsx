"use client"

import axios from "@/lib/axios"

// Style
import style from "../styles/header.module.scss"

//Components
import Image from "next/image"
import Link from "next/link"
import DrawerS1 from "@/components/tools/drawer/drawer"
import ModeSwitcher from "./modeSwitcher"

// Icons
import menuIcon from "../../../../../public/icons/menuIcon.svg"
import advIcon from "../../../../../public/icons/advIcon.svg"
import couponsIcon from "../../../../../public/icons/couponsIcon.svg"
import racesIcon from "../../../../../public/icons/racesIcon.svg"
import votesIcon from "../../../../../public/icons/votesIcon.svg"
import subscriptionsIcon from "../../../../../public/icons/subscriptionIcon.svg"
import privacyPolicyIcon from "../../../../../public/icons/privacyPolicyIcon.svg"
import termsIcons from "../../../../../public/icons/termsIcons.svg"
import caontactUsIcon from "../../../../../public/icons/caontactUsIcon.svg"
import snapIcon from "../../../../../public/icons/snapIcon.svg"
import xIcon from "../../../../../public/icons/xIcon.svg"
import facebookIcon from "../../../../../public/icons/facebookIconS2.svg"
import instaIcon from "../../../../../public/icons/instaIconS2.svg"
import tictokIcon from "../../../../../public/icons/tictok.svg"
import youtubeIcon from "../../../../../public/icons/youtube.svg"

// Hooks
import Cookies from "js-cookie"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"

// Types
import { AppDispatch } from "@/store/store"

// Thunks
import { getSocial } from "@/store/slices/social/socialSlice"

const Drawer: React.FC = (): JSX.Element => {
  const t = useTranslations("Header")

  const { socialLinks } = useSelector((state: { social: any }) => state.social)

  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const isAuth = !!Cookies.get("AToken")
  const pathName = usePathname()
  const dispatch = useDispatch<AppDispatch>()

  const showDrawer = () => {
    setOpen(true)
  }

  const onClose = () => {
    setOpen(false)
  }

  const logoutHandler = () => {
    setLoading(true)
    axios.get("/logout").then(() => {
      setLoading(false)
      Cookies.remove("AToken")
      Cookies.remove("AUser")
      window.location.href = "/"
    })
  }

  useEffect(() => {
    dispatch(getSocial())
  }, [])

  useEffect(() => {
    if (open) {
      setOpen(false)
    }
  }, [pathName])

  return (
    <>
      <button className="menuBtn" onClick={showDrawer}>
        <Image src={menuIcon} alt={t("Menu")} />
      </button>
      <DrawerS1 title={<ModeSwitcher />} onClose={onClose} open={open}>
        <div className={`${style.mainDrawer} flexColumn`}>
          <ul className="links">
            <li>
              <Link href="/providers">
                <Image src={advIcon} alt={t("Add adv")} />
                <span>{t("Add adv")}</span>
              </Link>
            </li>
            {isAuth && (
              <li>
                <Link href="/profile/my-coupons">
                  <Image src={couponsIcon} alt={t("Coupons")} />
                  <span>{t("My coupons")}</span>
                </Link>
              </li>
            )}
            <li>
              <Link href="/competitions">
                <Image src={racesIcon} alt={t("Competitions")} />
                <span>{t("Competitions")}</span>
              </Link>
            </li>
            <li>
              <Link href="/vote">
                <Image src={votesIcon} alt={t("Voting")} />
                <span>{t("Voting")}</span>
              </Link>
            </li>
            {isAuth && (
              <li className="subscriptions">
                <Link href="/profile/subscriptions">
                  <Image src={subscriptionsIcon} alt={t("Subscription Management")} />
                  <span>{t("Subscription Management")}</span>
                </Link>
              </li>
            )}
            <li>
              <Link href="/privacy-policy">
                <Image src={privacyPolicyIcon} alt={t("Privacy policy")} />
                <span>{t("Privacy policy")}</span>
              </Link>
            </li>
            <li>
              <Link href="/terms-conditions">
                <Image src={termsIcons} alt={t("Terms and Conditions")} />
                <span>{t("Terms and Conditions")}</span>
              </Link>
            </li>
            <li>
              <Link href="/contact-us">
                <Image src={caontactUsIcon} alt={t("Contact us")} />
                <span>{t("Contact us")}</span>
              </Link>
            </li>
          </ul>

          {isAuth && (
            <button className="flexCenter" onClick={logoutHandler}>
              <span className="icon"></span>
              <span>{t("Log out")}</span>
            </button>
          )}

          <ul className="social flexCenter">
            <li>
              <a href={socialLinks?.snapchat} target="_blank">
                <Image src={snapIcon} alt={t("Snapchat")} />
              </a>
            </li>
            <li>
              <a href={socialLinks?.twitter_x} target="_blank">
                <Image src={xIcon} alt={t("X")} />
              </a>
            </li>
            <li>
              <a href={socialLinks?.facebook} target="_blank">
                <Image src={facebookIcon} alt={t("Facebook")} />
              </a>
            </li>
            <li>
              <a href={socialLinks?.instagram} target="_blank">
                <Image src={instaIcon} alt={t("Instagram")} />
              </a>
            </li>

            <li>
              <a href={socialLinks?.youtube} target="_blank">
                <Image src={youtubeIcon} alt={t("Youtube")} />
              </a>
            </li>

            <li>
              <a href={socialLinks?.tiktok} target="_blank">
                <Image src={tictokIcon} alt={t("Tiktok")} />
              </a>
            </li>
          </ul>
        </div>
      </DrawerS1>
    </>
  )
}

export default Drawer
