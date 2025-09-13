// Images
import playStore from "../../../../public/images/playStore.png"
import appStore from "../../../../public/images/appStore.png"
import app from "../../../../public/images/app.png"

// Components
import Image from "next/image"
import { Col, Row } from "antd"

// Hooks
import { useTranslations } from "next-intl"

const AppSection: React.FC = (): JSX.Element => {
  const t = useTranslations("Common")

  return (
    <section className="appSection">
      <div className="container">
        <Row>
          <Col xs={12}>
            <div className="info flexColumn">
              <p>{t("Vote now for the best players and clubs! Download the app and be part of the decision")}</p>
              <ul className="flexCenter">
                <li>
                  <a href="">
                    <Image src={playStore} alt={t("App Store")} />
                  </a>
                </li>

                <li>
                  <a href="">
                    <Image src={appStore} alt={t("Play Store")} />
                  </a>
                </li>
              </ul>
            </div>
          </Col>
          <Col xs={12}>
            <div className="img">
              <Image src={app} height={450} width={350} alt={t("Assist 10 App")} />
            </div>
          </Col>
        </Row>
      </div>
    </section>
  )
}

export default AppSection
