// Style
import style from "./styles/voteComponent.module.scss"

// Components
import VoteSection from "./sections/raceSection/voteSection"
import AppSection from "../tools/appSection/appSection"

// Hooks
import { useTranslations } from "next-intl"

// Types
import { VotingData } from "@/utils/types"

const RacesComponent: React.FC<{ votingData: VotingData }> = ({ votingData }) => {
  const t = useTranslations("Voting")

  return (
    <div className={`${style.voteComponent}`}>
      <div className="container">
        <section className="headPage">
          <h1>{t("Voting on the Kuwaiti League")}</h1>
        </section>

        <VoteSection {...votingData[0]} />
      </div>
      <AppSection />
    </div>
  )
}

export default RacesComponent
