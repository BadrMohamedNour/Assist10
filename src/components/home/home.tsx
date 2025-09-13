// Style
import style from "./styles/home.module.scss"

// Components
import { Col, Row } from "antd"
import CompetitionsSection from "./sections/competitionsSection"
import NewsSection from "./sections/newsSection"
import CouponsSection from "./sections/couponsSection"
import SideBanner from "./sections/sideBanner"
import MainSection from "./sections/mainSection"
import AdBanner from "../tools/AdSense/AdBanner"

// Hooks
import { homeData } from "@/utils/types"

const HomeComponent: React.FC<{ homeData: homeData }> = ({ homeData }) => {
  return (
    <main className={style.homeComponent}>
      <div className="container">
        <Row gutter={[20, 20]}>
          <Col md={6}>
            <CompetitionsSection compititions={homeData.competitions} />

            <AdBanner dataAdFormat="auto" dataFullWidthResponsive={true} dataAdSlot="4284247248" />

            <NewsSection news={homeData.news} />
          </Col>

          <Col md={12}>
            <MainSection />
          </Col>

          <Col md={6}>
            <CouponsSection coupons={homeData.coupons} />

            <AdBanner dataAdFormat="auto" dataFullWidthResponsive={true} dataAdSlot="4284247248" />

            <SideBanner />
          </Col>
        </Row>
      </div>
    </main>
  )
}

export default HomeComponent
