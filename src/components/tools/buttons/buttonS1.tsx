// Components
import Link from "next/link"

// Style
import style from "./styles/buttons.module.scss"

// Hooks
import { useTranslations } from "next-intl"

const ButtonS1 = ({ path }: { path: string }) => {
  const t = useTranslations("Common")

  return (
    <Link href={path} className={style.buttonS1}>
      {t("View all")}
    </Link>
  )
}

export default ButtonS1
