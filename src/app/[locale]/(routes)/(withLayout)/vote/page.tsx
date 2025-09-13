//Components
import { getVotingData } from "@/apiCalls/votingApiCall"
import VoteComponent from "@/components/vote/vote"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const VotePage: React.FC = async (): Promise<JSX.Element> => {
  const votingData = await getVotingData()

  return <VoteComponent votingData={votingData} />
}

export default VotePage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Voting"),
    description: t("Voting"),
  }
}
