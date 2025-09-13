"use client"
// Style
import style from "./styles/header.module.scss"

// Icons
import logo from "../../../../public/icons/logo.svg"
import logoDark from "../../../../public/icons/logo-dark.svg"

import subscriptionsIcon from "../../../../public/icons/subscriptionsIcon.svg"
import profileIcon from "../../../../public/icons/profileIcon.svg"

// Components
import Link from "next/link"
import Image from "next/image"
import Menu from "./sections/menu"
import LangSwitcher from "./sections/langSwitcher"
import Drawer from "./sections/drawer"

// Hooks
import Cookies from "js-cookie"
import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"
import useDarkMode from "@/hooks/useDarkMode"

const AppHeader: React.FC = (): JSX.Element => {
  const t = useTranslations("Header")
  const [userInfo, setUserInfo] = useState<any>(null)

  const isDark = useDarkMode()

  useEffect(() => {
    const user = Cookies.get("AUser")
    if (user) {
      setUserInfo(JSON.parse(user))
    }
  }, [Cookies.get("AUser")])

  return (
    <header className={style.header}>
      <div className="content flexBetween">
        <div className="logoLangSubs flexCenter">
          <Drawer />

          <div className="logo">
            <Link href="/">
              <Image src={isDark ? logoDark : logo} alt={t("Assist 10")} />
            </Link>
          </div>

          {userInfo && (
            <div className="subscriptions">
              <Link href="/profile/subscriptions" className="flexCenter">
                <div className="icon">
                  <Image src={subscriptionsIcon} alt={t("Subscriptions")} />
                  <span className="count">1</span>
                </div>
                <span>{t("Subscriptions")}</span>
              </Link>
            </div>
          )}
        </div>

        <Menu />

        <div className="actions flexCenter">
          {userInfo ? (
            <Link href="/profile" className="profile">
              <Image src={userInfo.avatar} alt={t("Profile")} fill={true} />
            </Link>
          ) : (
            <Link href="/login" className="profile avatar">
              <Image src={profileIcon} alt={t("Login")} />
            </Link>
          )}

          <LangSwitcher />
        </div>
      </div>
    </header>
  )
}

export default AppHeader
