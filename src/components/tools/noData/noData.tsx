// cOMPONENTS
import Image from "next/image"

// Style
import style from "./styles/noData.module.scss"

// Icons
import noResult from "../../../../public/images/noResult.svg"
import noResultDark from "../../../../public/images/noResultDark.svg"

// Hooks
import { useTranslations } from "next-intl"
import useDarkMode from "@/hooks/useDarkMode"

const NoData: React.FC = () => {
  const t = useTranslations("Coupons")

  const isDark = useDarkMode()

  return (
    <div className={style.noData}>
      <div className="icon">
        {isDark ? <Image src={noResultDark} alt={t("No Result")} /> : <Image src={noResult} alt={t("No Result")} />}
      </div>
      <p>{t("No matching results found")}</p>
    </div>
  )
}

export default NoData
