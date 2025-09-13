// Components
import Link from "next/link"
import Image from "next/image"
import SigninWithGoogleButton from "./sections/signinWithGoogleButton"

// Images
import logo from "../../../../../public/icons/logoS2.svg"

// Hooks
import { useTranslations } from "next-intl"

const FormSection: React.FC = (): JSX.Element => {
  const t = useTranslations("Login")

  return (
    <div className="login flexColumn">
      <Link href="/" className="logo flexCenter">
        <Image src={logo} alt={t("Assist 10")} />
        <span>Assist 10</span>
      </Link>

      <div className="form flexColumn">
        <h1>{t("Log in")}</h1>
        <SigninWithGoogleButton />
      </div>
    </div>
  )
}

export default FormSection
