import Image from "next/image"

// Images
import mainScreenShot from "../../../../../public/photos/mainScreenShot.png"

const MainScreenShotSection: React.FC = (): JSX.Element => {
  return (
    <section className="mainScreenShotSection">
      <div>
        <Image src={mainScreenShot} alt="hero" />
      </div>
    </section>
  )
}

export default MainScreenShotSection
