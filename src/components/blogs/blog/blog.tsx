import { Row, Col } from "antd"

import style from "./styles/singleNewsComponent.module.scss"

// Components
import HeroSection from "./sections/heroSection"
import RelatedNewsSection from "./sections/relatedNewsSection"
import ContentSection from "./sections/contentSection"
import MainScreenShotSection from "./sections/mainScreenShot"
import RealtedSection from "./sections/realtedSection"
import AppSection from "@/components/tools/appSection/appSection"

const BlogComponent: React.FC<{ news: any }> = ({ news }): JSX.Element => {
  return (
    <div className={`${style.singleNewsComponent}`}>
      <section className="container">
        <HeroSection />

        <Row gutter={[16, 16]}>
          <Col xs={24} xl={16}>
            <ContentSection news_details={news.news_details} tags={news.tags} />
          </Col>

          <Col xs={24} xl={8}>
            <RealtedSection newest={news.newest} />
          </Col>
        </Row>

        <RelatedNewsSection news={news.related_news} />

        <MainScreenShotSection />
      </section>

      <AppSection />
    </div>
  )
}

export default BlogComponent
