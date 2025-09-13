"use client"

// Components
import Image from "next/image"
import { Dropdown } from "antd"

// Icons
import langIcon from "../../../../../public/icons/langIcon.svg"
import chevronDown from "../../../../../public/icons/chevronDown.svg"
import en from "../../../../../public/icons/en.png"
import ar from "../../../../../public/icons/ar.png"

// Types
import type { MenuProps } from "antd"

// Hooks
import { useTransition } from "react"
import { useLocale, useTranslations } from "next-intl"

const LangSwitcher = () => {
  const [isPending, startTransition] = useTransition()
  const t = useTranslations("Header")
  const locale = useLocale()

  const items: MenuProps["items"] = [
    {
      label: (
        <button onClick={() => onSelectChange("en")} className="flexCenter" disabled={locale === "en"}>
          <Image src={en} alt="English" />
          <span>English</span>
        </button>
      ),
      key: "0",
    },
    {
      label: (
        <button onClick={() => onSelectChange("ar")} className="flexCenter" disabled={locale === "ar"}>
          <Image src={ar} alt="العربية" />
          <span>العربية</span>
        </button>
      ),
      key: "1",
    },
  ]

  const onSelectChange = (nextLocale: string) => {
    startTransition(() => {
      document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`
      window.location.reload()
    })
  }

  return (
    <Dropdown
      menu={{ items }}
      trigger={["click"]}
      rootClassName="langDropdownItems"
      className="langDropdown flexCenter"
      disabled={isPending}
    >
      <a onClick={(e) => e.preventDefault()}>
        <Image src={langIcon} alt={t("Language")} />
        <Image src={chevronDown} alt={t("Arrow")} />
      </a>
    </Dropdown>
  )
}

export default LangSwitcher
