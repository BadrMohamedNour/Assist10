// Components
import Advertisement from "@/components/tools/advertisement/advertisement"
import NewsSection from "@/components/tools/newsSection/newsSection"
import ButtonS2 from "@/components/tools/buttons/buttonS2"

// Hooks
import { useTranslations } from "next-intl"

const MovementNewsSection: React.FC = (): JSX.Element => {
  const t = useTranslations("News")

  const news = Array(16).fill({
    image: "/photos/news1.png",
    title: "نهائي اليورو.. يامال يدخل التاريخ من أبواب مختلفة",
    time: "أمس",
    source: "موقع يلا كوره",
  })

  const news2 = Array(8).fill({
    image: "/photos/news1.png",
    title: "نهائي اليورو.. يامال يدخل التاريخ من أبواب مختلفة",
    time: "أمس",
    source: "موقع يلا كوره",
  })

  return (
    <div className="latestNews flexColumn gap-32">
      <NewsSection news={news} />

      <Advertisement imagePath="/photos/adv.png" text="تابع البث المباشر وشارك في مسابقات الفرق المفضلة" />

      <NewsSection news={news2} />

      <ButtonS2 title={t("See more")} onclick={() => {}} />
    </div>
  )
}

export default MovementNewsSection
