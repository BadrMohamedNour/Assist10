// Components
import Stories from "./stories/stories"
import MatchesSection from "./matchesSection"
import AdsSection from "./adsSection"

const MainSection = () => {
  return (
    <section className="mainSection">
      <Stories />

      <AdsSection />

      <MatchesSection />
    </section>
  )
}

export default MainSection
