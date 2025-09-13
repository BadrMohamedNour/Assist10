// Components
import Image from "next/image"
import Jury from "./sections/jury"

//Icons
import arrow from "../../../../../public/icons/upArrow.svg"
import banner from "../../../../../public/images/vote.svg"

// Hooks
import { useTranslations } from "next-intl"

const VoteSection: React.FC<{ id: number; name: string; voters: number; end_date: string; round_number: number }> = ({
  voters,
  end_date,
  round_number,
}): JSX.Element => {
  const t = useTranslations("Voting")

  return (
    <section className="voteDetials flexColumn">
      <div className="banner">
        <Image src={banner} alt="vote" />
      </div>

      <div>
        <h2>{t("Vote on the league")}</h2>
        <p>{t("description")}</p>
      </div>

      <div className="boxes flexCenter">
        <div className="box flex-1">
          <h3>{t("How to vote")}:</h3>
          <ul>
            <li>{t("Select the match you want to predict the outcome of")}</li>
            <li>{t("Determine the outcome you think will be achieved")}</li>
            <li>
              {t("After the match ends, a draw will be held to select three winners from among the correct predictors")}
            </li>
            <li>{t("Winners will be notified via the app to receive prizes")}</li>
          </ul>
        </div>

        <div className="box flex-1">
          <h3>{t("Voting Policy")}</h3>
          <ul>
            <li>{t("Select the match you want to predict the outcome of")}</li>
            <li>{t("Determine the outcome you think will be achieved")}</li>
            <li>
              {t("After the match ends, a draw will be held to select three winners from among the correct predictors")}
            </li>
            <li>{t("Winners will be notified via the app to receive prizes")}</li>
          </ul>
        </div>
      </div>

      <div className="race">
        <div className="bg">
          <div className="img">
            <Image src="/images/voteBg.svg" alt="" fill={true} />
          </div>
        </div>

        <div className="content flexColumn">
          <h4>{t("Voting is now available")}</h4>

          <ul>
            <li className="flexCenter">
              <span className="name">{t("Number of predictions")}:</span>
              <span className="round">{voters}</span>
            </li>
            <li className="flexCenter">
              <span className="name">{t("Current round available for voting")}</span>
              <span className="round">
                {t("Round")} {round_number}
              </span>
            </li>
          </ul>

          <button className="flexCenter">
            <span>{t("Download the app and start voting")}</span>
            <Image src={arrow} alt={t("Download the app and start voting")} />
          </button>
        </div>
      </div>

      <div className="jury">
        <h5>{t("Jury")}</h5>

        <Jury />
      </div>

      <div>
        <button className="appBtn flexCenter">
          <span>{t("Download the app now")}</span>
          <Image src={arrow} alt={t("Download the app now")} />
        </button>
      </div>
    </section>
  )
}

export default VoteSection
