// Components
import { useTranslations } from "next-intl"
import Link from "next/link"

const ContentSection: React.FC<{ news_details: any; tags: any }> = ({ news_details, tags }): JSX.Element => {
  const t = useTranslations("News")

  return (
    <div className="contentSection flexColumn">
      <h1>{news_details.title}</h1>

      <div dangerouslySetInnerHTML={{ __html: news_details.description }}></div>

      <h3>{t("Related topics")}</h3>

      <ul className="tags flexCenter">
        {tags.map((tag: any) => (
          <li key={tag.id}>
            <Link href={`/news/${tag.id}`}>{tag.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ContentSection
