// Components
import ButtonS1 from "../../tools/buttons/buttonS1"
import News from "@/components/tools/news/news"

// Types
import { NewsItem } from "@/utils/types"

// Hooks
import { useTranslations } from "next-intl"

const NewsSection: React.FC<{ news: NewsItem[] }> = ({ news }): JSX.Element => {
  const t = useTranslations("Common")

  return (
    <section className="sidebarS1">
      <div className="head flexBetween">
        <h6>{t("News")}</h6>

        <ButtonS1 path="/news" />
      </div>

      <div className="news flexColumn gap-12">
        {news.map((item: NewsItem) => (
          <News className="noBorder" {...item} key={item.title} />
        ))}
      </div>
    </section>
  )
}

export default NewsSection
