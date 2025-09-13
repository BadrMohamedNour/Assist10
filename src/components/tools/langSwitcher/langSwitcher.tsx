"use client"

import { useTransition } from "react"

// Components
import { Dropdown } from "antd"

// Icons
import langIcon from "../../../../public/icons/langIconS2.svg"
import chevronDown from "../../../../public/icons/chevronDown.svg"

// Types
import type { MenuProps } from "antd"
import Image from "next/image"

// Hooks
import { useLocale, useTranslations } from "next-intl"

const LangSwitcher = () => {
  const [isPending, startTransition] = useTransition()
  const t = useTranslations("Common")
  const locale = useLocale()

  const items: MenuProps["items"] = [
    {
      label: (
        <button onClick={() => onSelectChange("en")} disabled={locale === "en"}>
          {t("English")}
        </button>
      ),
      key: "0",
    },
    {
      label: (
        <button onClick={() => onSelectChange("ar")} disabled={locale === "ar"}>
          {t("Arabic")}
        </button>
      ),
      key: "1",
    },
  ]

  const onSelectChange = (nextLocale: any) => {
    startTransition(() => {
      document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`
      window.location.reload()
    })
  }

  return (
    <Dropdown menu={{ items }} trigger={["click"]} className="langDropdown flexCenter">
      <a onClick={(e) => e.preventDefault()}>
        <Image src={langIcon} alt={t("Language")} />
        <span>{t("Arabic")}</span>
        <Image src={chevronDown} alt={t("Arrow")} />
      </a>
    </Dropdown>
  )
}

export default LangSwitcher
