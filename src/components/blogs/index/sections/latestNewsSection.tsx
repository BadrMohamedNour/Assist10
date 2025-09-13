import Image from "next/image"

// Components
import { Col, Row } from "antd"
import NewsList from "@/components/tools/newsList/newsList"
import Advertisement from "@/components/tools/advertisement/advertisement"
import NewsSection from "@/components/tools/newsSection/newsSection"
import Link from "next/link"

// Hooks
import { useTranslations } from "next-intl"
import { useSelector } from "react-redux"
import Loading from "@/components/tools/loading/loading"

const LatestNewsSection: React.FC = (): JSX.Element => {
  const t = useTranslations("News")

  const { news, loading } = useSelector((state: { news: any }) => state.news)

  return (
    <div className="latestNews flexColumn gap-32">
      {loading ? (
        <Loading />
      ) : (
        <>
          <section className="latestNewsSection">
            <Row gutter={[24, 24]}>
              <Col xs={{ span: 24, order: 2 }} lg={{ span: 10, order: 1 }} xl={{ span: 8, order: 1 }}>
                <NewsList list={news?.newest_list} title={t("Latest News")} path="/news/general" />
              </Col>
              <Col xs={{ span: 24, order: 1 }} lg={{ span: 14, order: 2 }} xl={{ span: 16, order: 2 }}>
                <Link href={`/news/general/${news?.newest_first?.id}`} className="mainNews">
                  <div className="img">
                    <Image src={news?.newest_first?.image} alt={news?.newest_first?.title} fill={true} />
                  </div>

                  <div className="info">
                    <div className="title">{news?.newest_first?.title}</div>
                    <div className="dateSource">
                      <span>{news?.newest_first?.time}</span>
                      <span>-</span>
                      <span>{news?.newest_first?.source}</span>
                    </div>
                  </div>
                </Link>
              </Col>
            </Row>
          </section>
          <Advertisement imagePath="/photos/adv.png" text="تابع البث المباشر وشارك في مسابقات الفرق المفضلة" />
          {news?.news_with_tags?.map((news: any) => (
            <NewsSection title={news.title} path={`/news/${news.id}`} news={news?.data} />
          ))}
        </>
      )}
    </div>
  )
}

export default LatestNewsSection
