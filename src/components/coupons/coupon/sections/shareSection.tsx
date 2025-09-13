"use client"

// Components
import Image from "next/image"

// Icons
import share from "../../../../../public/icons/shareIcon.svg"

// Hooks
import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"

const ShareSection: React.FC = () => {
  const t = useTranslations("Coupons")
  const [currentUrl, setCurrentUrl] = useState("")

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href)
    }
  }, [])

  return (
    <a href={`https://wa.me/?text=${encodeURIComponent(currentUrl)}`} target="_blank" rel="noopener noreferrer">
      <Image src={share} alt={t("Share")} />
    </a>
  )
}

export default ShareSection
