"use client"

// Components
import ButtonS2 from "@/components/tools/buttons/buttonS2"

// Hooks
import { useTranslations } from "next-intl"

const LoadMoreBtn: React.FC = () => {
  const t = useTranslations("News")

  return <ButtonS2 title={t("See more")} onclick={() => {}} />
}

export default LoadMoreBtn
