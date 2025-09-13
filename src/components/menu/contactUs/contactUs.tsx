// Style
import style from "./styles/contactUsComponent.module.scss"

// Components
import ContactForm from "./sections/forms/contactForm"

// Hooks
import { useTranslations } from "next-intl"

const ContactUsComponent: React.FC = (): JSX.Element => {
  const t = useTranslations("ContactUs")

  return (
    <main className={`${style.contactUsComponent} bg-gray`}>
      <div className="container">
        <section className="pageHead">
          <h1>{t("Contact Us")}</h1>
        </section>

        <ContactForm />
      </div>
    </main>
  )
}

export default ContactUsComponent
