import Image from "next/image"

// Components
import MatchCompetition from "./sections/matchCompetition"
import TournamentCompetition from "./sections/tournamentCompetition"

//Icons & Images
import arrow from "../../../../../public/icons/upArrow.svg"
import matchCompetition from "../../../../../public/images/matchCompetitionBg.svg"
import tournamentCompetition from "../../../../../public/images/tournamentCompetitionBg.svg"

// Hooks
import { useTranslations } from "next-intl"

const CompetitionSection: React.FC<{ title: string; id: string; type: number }> = ({
  title,
  type,
  id,
}): JSX.Element => {
  const t = useTranslations("Competitions")

  return (
    <section className="competition flexColumn">
      <div className="banner">
        {type === 1 ? (
          <>
            <div className="img">
              <Image src={matchCompetition} alt="competition" />
            </div>
            <span>{t("Match Competition")}</span>
          </>
        ) : (
          <>
            <div className="img">
              <Image src={tournamentCompetition} alt="competition" />
            </div>
            <span>{t("Tournament Competition")}</span>
          </>
        )}
      </div>
      <div id={id}>
        <h2>{title}</h2>
        <p>{t("Competition_des")}</p>
      </div>

      <div className="boxes flexCenter">
        <div className="box flex-1">
          <h3>{t("How to participate")}:</h3>
          <ul>
            <li>{t("Select the match you want to predict the outcome of")}</li>
            <li>{t("Determine the outcome you think will be achieved")}</li>
            <li>
              {t(
                "After the match ends, a draw will be held to select three winners from among the correct predictions"
              )}
            </li>
            <li>{t("Winners will be notified via the app to claim their prizes")}</li>
          </ul>
        </div>

        <div className="box flex-1">
          <h3>{t("Voting Policy")}:</h3>
          <ul>
            <li>{t("Select the match you want to predict the outcome of")}</li>
            <li>{t("Determine the outcome you think will be achieved")}</li>
            <li>
              {t(
                "After the match ends, a draw will be held to select three winners from among the correct predictions"
              )}
            </li>
            <li>{t("Winners will be notified via the app to claim their prizes")}</li>
          </ul>
        </div>
      </div>

      <div className="current">
        <h4>{t("Current Competitions")}</h4>

        {type === 1 ? <MatchCompetition /> : <TournamentCompetition />}
      </div>

      <div>
        <button className="flexCenter">
          <span>{t("Download the app now")}</span>
          <Image src={arrow} alt={t("Download the app now")} />
        </button>
      </div>
    </section>
  )
}

export default CompetitionSection
