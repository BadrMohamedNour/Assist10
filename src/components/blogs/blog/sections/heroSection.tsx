import Image from "next/image"

// Images
import hero from "../../../../../public/photos/hero.png"

const HeroSection: React.FC = (): JSX.Element => {
  return (
    <section className="heroSection">
      <div>
        <Image src={hero} alt="hero" />
      </div>
    </section>
  )
}

export default HeroSection
