"use client"

// Style
import style from "./styles/footer.module.scss"

// Components
import Link from "next/link"
import Image from "next/image"
import { Col, Row } from "antd"

// Icons & Images
import logo from "../../../../public/images/logoS2.svg"
import insta from "../../../../public/icons/instaIcon.svg"
import twitter from "../../../../public/icons/twitterIcon.svg"
import facebook from "../../../../public/icons/facebookIcon.svg"
import youtube from "../../../../public/icons/youtubeIcon.svg"
import tictok from "../../../../public/icons/tictokIcon.svg"
import snapchat from "../../../../public/icons/snapchatIcon.svg"
import phoneIcon from "../../../../public/icons/phoneIcon.svg"
import emailIcon from "../../../../public/icons/emailIcon.svg"
import appStore from "../../../../public/images/appStore.svg"
import playStore from "../../../../public/images/playStore.svg"

// Hooks
import { useTranslations } from "next-intl"
import Cookies from "js-cookie"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"

// Thunks
import { getSocial } from "@/store/slices/social/socialSlice"

// Types
import { AppDispatch } from "@/store/store"

const Footer: React.FC = (): JSX.Element => {
  const t = useTranslations("Footer")

  const { socialLinks } = useSelector((state: { social: any }) => state.social)

  const [userInfo, setUserInfo] = useState<any>(null)

  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    dispatch(getSocial())

    const user = Cookies.get("AUser")
    if (Cookies.get("AUser")) {
      setUserInfo(user)
    }
  }, [Cookies.get("AUser")])

  return (
    <footer className={style.footer}>
      <div className="container">
        <Row gutter={[0, 32]}>
          <Col sm={24} lg={4}>
            <div className="logo">
              <Image src={logo} alt={t("Assist 10")} />
            </div>

            <ul className="socials flexCenter">
              <li>
                <a href={socialLinks?.instagram} target="_blank">
                  <Image src={insta} alt={t("Instagram")} />
                </a>
              </li>
              <li>
                <a href={socialLinks?.twitter_x} target="_blank">
                  <Image src={twitter} alt={t("X")} />
                </a>
              </li>
              <li>
                <a href={socialLinks?.facebook} target="_blank">
                  <Image src={facebook} alt={t("Facebook")} />
                </a>
              </li>
            </ul>

            <ul className="socials flexCenter">
              <li>
                <a href={socialLinks?.youtube} target="_blank">
                  <Image src={youtube} alt={t("Youtube")} />
                </a>
              </li>
              <li>
                <a href={socialLinks?.tiktok} target="_blank">
                  <Image src={tictok} alt={t("Tiktok")} />
                </a>
              </li>
              <li>
                <a href={socialLinks?.snapchat} target="_blank">
                  <Image src={snapchat} alt={t("Snapchat")} />
                </a>
              </li>
            </ul>
          </Col>

          <Col sm={6} lg={4}>
            <h5>{t("Subpages")}</h5>
            <ul className="flexColumn">
              <li>
                <Link href="/coupons">{t("Coupons")}</Link>
              </li>
              <li>
                <Link href="/competitions">{t("Competitions")}</Link>
              </li>
              <li>
                <Link href="/vote">{t("Voting")}</Link>
              </li>
              <li>
                <Link href="/providers">{t("Add adv")}</Link>
              </li>
              {userInfo && (
                <li>
                  <Link href="/profile/subscriptions">{t("Subscriptions")}</Link>
                </li>
              )}
            </ul>
          </Col>

          <Col sm={6} lg={4}>
            <h5>{t("Subpages")}</h5>
            <ul className="flexColumn">
              <li>
                <Link href="/privacy-policy">{t("Privacy policy")}</Link>
              </li>
              <li>
                <Link href="/terms-conditions">{t("Terms and Conditions")}</Link>
              </li>
            </ul>
          </Col>

          <Col sm={6} lg={4}>
            <h5>{t("Contact us")}</h5>

            <ul className="info flexColumn">
              <li>
                <Link href="/contact-us">{t("Contact us")}</Link>
              </li>
              <li>
                <a href="tel:+996284647384" className="flexCenter">
                  <Image src={phoneIcon} alt={t("Phone")} />
                  <span>+996284647384</span>
                </a>
              </li>
              <li>
                <a href="mailto:Assist10@email.com" className="flexCenter">
                  <Image src={emailIcon} alt={t("Email")} />
                  <span>Assist10@email.com</span>
                </a>
              </li>
            </ul>
          </Col>

          <Col sm={6} lg={4}>
            <h5>{t("Download the App")}</h5>
            <ul className="appLinks flexColumn">
              <li>
                <a href="/">
                  <Image src={appStore} alt={t("App Store")} />
                </a>
              </li>
              <li>
                <a href="/">
                  <Image src={playStore} alt={t("Play Store")} />
                </a>
              </li>
            </ul>
          </Col>
        </Row>

        <div className="copyright">
          <p>{t("All rights reserved to Assist10")}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
