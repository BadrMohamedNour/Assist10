// Hooks
import { useTranslations } from "next-intl"

const PrivacyPolicyComponent: React.FC<{ data: string }> = ({ data }): JSX.Element => {
  const t = useTranslations("PrivacyPolicy")

  return (
    <main className="container">
      <section className="pageHead">
        <h1>{t("Privacy policy")}</h1>
      </section>

      <section className="subContainer">
        <div className="pageSubHead flexBetween">
          <h2>{t("Privacy policy")}</h2>
          <span>{t("Last update")} 22/10/2022</span>
        </div>

        <div dangerouslySetInnerHTML={{ __html: data }}></div>
      </section>
    </main>
  )
}

export default PrivacyPolicyComponent
