// Style
import style from "./styles/supportComponent.module.scss"

// Components
import ContactForm from "./sections/forms/contactForm"

// Hooks
import { useTranslations } from "next-intl"
import Image from "next/image"

// Images
import logo from "../../../public/images/logoS2.svg"

const SupportComponent: React.FC = (): JSX.Element => {
  const t = useTranslations("ContactUs")

  return (
    <main className={style.contactUsComponent}>
      <div className="logo">
        <Image src={logo} alt={t("Assist 10")} />
      </div>

      <div>
        <ContactForm />
      </div>
    </main>
  )
}

export default SupportComponent
