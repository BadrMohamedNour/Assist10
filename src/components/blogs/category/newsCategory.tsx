// Components
import Advertisement from "../../tools/advertisement/advertisement"
import NewsSection from "../../tools/newsSection/newsSection"

// Hooks
import { useTranslations } from "next-intl"
import LoadMoreBtn from "./sections/loadMoreBtn"
import { NewsProps } from "@/utils/types"

const NewsCategoryComponent: React.FC<{ news: NewsProps[] }> = ({ news }): JSX.Element => {
  const t = useTranslations("News")

  return (
    <main className="container">
      <div className="flexColumn gap-32">
        <NewsSection title="أخبار مهمة" news={news?.slice(0, 15)} />

        <Advertisement imagePath="/photos/adv.png" text="تابع البث المباشر وشارك في مسابقات الفرق المفضلة" />

        {news?.length > 16 && <NewsSection news={news} />}

        <LoadMoreBtn />
      </div>
    </main>
  )
}

export default NewsCategoryComponent
