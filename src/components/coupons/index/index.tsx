// Style
import style from "./styles/couponsComponent.module.scss"

// Components
import CouponsSection from "./sections/couponsSection"

const CouponsComponent: React.FC = (): JSX.Element => {
  return (
    <main className={`${style.couponsComponent} container`}>
      <CouponsSection />
    </main>
  )
}

export default CouponsComponent
