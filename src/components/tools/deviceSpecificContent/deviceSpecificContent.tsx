"use client"

import { useEffect, useState } from "react"

// Style
import style from "./styles/deviceSpecificContent.module.scss"

// Components
import Image from "next/image"
import PageS1 from "../pageS1/pageS1"

// Images
import logo from "../../../../public/images/logoLight.svg"
import dark from "../../../../public/images/logoS2.svg"
import appStore from "../../../../public/images/appStoreLight.svg"
import playStore from "../../../../public/images/playStoreLight.svg"
import deviceSpecificContent from "../../../../public/images/deviceSpecificContent.svg"

// Hooks
import { Col, Row } from "antd"
import { useTranslations } from "next-intl"
import useDarkMode from "@/hooks/useDarkMode"
import LangSwitcher from "../langSwitcher/langSwitcher"

const DeviceSpecificContent: React.FC<{ children: React.ReactNode }> = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const t = useTranslations("DeviceSpecificContent")
  const [isSmallScreen, setIsSmallScreen] = useState(false)
  const isDarkMode = useDarkMode()

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 1024)
    }

    handleResize()

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  if (isSmallScreen) {
    return (
      <PageS1 bg={isDarkMode}>
        <div className={`${style.deviceSpecificContent}`}>
          <div className="head">
            <LangSwitcher />

            <div>
              {isDarkMode ? (
                <Image src={dark} alt={t("Assist 10")} height={80} width={150} />
              ) : (
                <Image src={logo} alt={t("Assist 10")} />
              )}
            </div>
          </div>

          <section>
            <Row gutter={[20, 20]}>
              <Col xs={24} md={12}>
                <div>
                  <h1>{t("Experience football like never before!")}</h1>
                  <p>{t("description")}</p>
                  <ul>
                    <li>{t("Live Scores: Follow every moment of the matches in real time")}</li>
                    <li>{t("Detailed Statistics: Information about players, teams, and tables")}</li>
                    <li>{t("Instant Notifications: Never miss a goal or a decisive moment")}</li>
                    <li>
                      {t("Support your favorite teams: Choose your team and get all the news and results about it")}
                    </li>
                    <li>{t("Simple and fast user interface: Great user experience for all football fans")}</li>
                  </ul>
                </div>
              </Col>
              <Col xs={24} md={12}>
                <div className="img">
                  <Image src={deviceSpecificContent} alt={t("Experience football like never before!")} />
                </div>
              </Col>
            </Row>

            <div>
              <h2>{t("Download the app now!")}</h2>
              <ul className="stores flexCenter">
                <li>
                  <a href="">
                    <Image src={appStore} alt={t("Play Store")} />
                  </a>
                </li>
                <li>
                  <a href="">
                    <Image src={playStore} alt={t("App Store")} />
                  </a>
                </li>
              </ul>
            </div>
          </section>

          <div className="copyright">
            <span>{t("© Copyright 2025 | Assist 10")}</span>
            <span>{t("We are located at Al Jahra, Kuwait")}</span>
          </div>
        </div>
      </PageS1>
    )
  }

  return <>{children}</>
}

export default DeviceSpecificContent
