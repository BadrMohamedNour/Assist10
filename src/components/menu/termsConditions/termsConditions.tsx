// Hooks
import { useTranslations } from "next-intl"

const TermsConditionsComponent: React.FC<{ data: string }> = ({ data }): JSX.Element => {
  const t = useTranslations("TermsConditions")

  return (
    <main className="container">
      <section className="pageHead">
        <h1>{t("Terms and Conditions")}</h1>
      </section>

      <section className="subContainer">
        <div className="pageSubHead flexBetween">
          <h2>{t("Terms and Conditions")}</h2>
          <span>{t("Last update")} 22/10/2022</span>
        </div>

        <div dangerouslySetInnerHTML={{ __html: data }}></div>
      </section>
    </main>
  )
}

export default TermsConditionsComponent
