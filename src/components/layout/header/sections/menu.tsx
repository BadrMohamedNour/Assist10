"use client"

import Link from "next/link"
import Image from "next/image"

// Icons
import advIcon from "../../../../../public/icons/advIcon.svg"

// Hooks
import { usePathname } from "next/navigation"
import { useTranslations } from "next-intl"

const Menu: React.FC = (): JSX.Element => {
  const t = useTranslations("Header")
  const pathName = usePathname()

  return (
    <ul className="links flexCenter">
      <li>
        <Link href="/coupons" className={pathName.startsWith("/coupons") ? "active" : ""}>
          {t("Coupons")}
        </Link>
      </li>
      <li>
        <Link href="/news" className={pathName.startsWith("/news") ? "active" : ""}>
          {t("News")}
        </Link>
      </li>
      <li>
        <Link href="/competitions" className={pathName.startsWith("/competitions") ? "active" : ""}>
          {t("Competitions")}
        </Link>
        <span className="count">1</span>
      </li>
      <li>
        <Link href="/vote" className={pathName.startsWith("/vote") ? "active" : ""}>
          {t("Voting")}
        </Link>
        <span className="count">1</span>
      </li>
      <li>
        <Link href="/providers" className="flexCenter">
          <Image src={advIcon} alt={t("Add adv")} />
          <span>{t("Add adv")}</span>
        </Link>
      </li>
    </ul>
  )
}

export default Menu
