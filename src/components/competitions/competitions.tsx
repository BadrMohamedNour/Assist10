// Style
import style from "./styles/competitionsComponent.module.scss"

// Components
import Image from "next/image"
import CompetitionSection from "./sections/competitionSection/competitionSection"
import AppSection from "../tools/appSection/appSection"

// Hooks
import { useTranslations } from "next-intl"

const CompetitionsComponent: React.FC<any> = ({ banners }) => {
  const t = useTranslations("Competitions")

  return (
    <main>
      <div className={`${style.competitionsComponent}`}>
        <div className="container">
          <section className="headPage">
            <h1>{t("Competitions")}</h1>

            <ul className="flexCenter">
              <li>
                <a href="#matchCompetition">
                  <div className="bg">
                    <div className="img">
                      <Image src="/images/matchCompetition.svg" fill={true} alt={t("Match Competition")} />
                    </div>
                  </div>
                  <span>{t("Match Competition")}</span>
                </a>
              </li>

              <li>
                <a href="#tournamentCompetition">
                  <div className="bg">
                    <div className="img">
                      <Image src="/images/tournamentCompetition.svg" fill={true} alt={t("Tournament Competition")} />
                    </div>
                  </div>
                  <span>{t("Tournament Competition")}</span>
                </a>
              </li>
            </ul>
          </section>

          <CompetitionSection id="matchCompetition" title={t("Match Competition")} type={1} />

          <CompetitionSection id="tournamentCompetition" title={t("Tournament Competition")} type={2} />
        </div>
      </div>
      <AppSection />
    </main>
  )
}

export default CompetitionsComponent
