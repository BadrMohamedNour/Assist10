// Components
import Advertisement from "@/components/tools/advertisement/advertisement"
import NewsSection from "@/components/tools/newsSection/newsSection"
import Heading from "@/components/tools/heading/heading"
import Filter from "./filter/filter"

// Hooks
import { useTranslations } from "next-intl"

const ResultSection: React.FC<{
  filtered: boolean
  setFiltered: React.Dispatch<React.SetStateAction<boolean>>
}> = ({ filtered, setFiltered }): JSX.Element => {
  const t = useTranslations("News")

  const news = Array(16).fill({
    imagePath: "/photos/news1.png",
    title: "نهائي اليورو.. يامال يدخل التاريخ من أبواب مختلفة",
    time: "أمس",
    source: "موقع يلا كوره",
  })

  return (
    <div className="resultSection flexColumn gap-32">
      <div className="flexBetween">
        <Heading title={t("Filter results")} />

        <Filter filtered={filtered} setFiltered={setFiltered} />
      </div>
      <NewsSection news={news} />

      <Advertisement imagePath="/photos/adv.png" text="تابع البث المباشر وشارك في مسابقات الفرق المفضلة" />

      <NewsSection news={news} />
    </div>
  )
}

export default ResultSection
