// Images
import logo from "../../../../public/images/logoS2.svg"

// Components
import Image from "next/image"
import Link from "next/link"
import LangSwitcher from "../langSwitcher/langSwitcher"

// Hooks
import { usePathname } from "next/navigation"
import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"
import { isMobile, isTablet } from "react-device-detect"

const PageS1: React.FC<{ children: React.ReactNode; bg?: boolean }> = ({ children, bg }): JSX.Element => {
  const t = useTranslations("Common")

  const [isMobileOrTablet, setIsMobileOrTablet] = useState(false)

  const pathName = usePathname()

  useEffect(() => {
    if (isMobile || isTablet) {
      setIsMobileOrTablet(true)
    }
  }, [])

  return (
    <main className={`pageS1 flexColumn ${bg ? "bg" : ""}`}>
      {pathName.includes("providers") && (
        <div className="mob">
          <LangSwitcher />
        </div>
      )}

      {isMobileOrTablet ? (
        <div className="logo">
          <Image src={logo} alt={t("Assist 10")} />
        </div>
      ) : (
        <Link href="/" className="logo">
          <Image src={logo} alt={t("Assist 10")} />
        </Link>
      )}

      <div className="content">{children}</div>

      <Link href={isMobileOrTablet ? "/support" : "/contact-us"} className="support">
        {t("Contact Support")}
      </Link>
    </main>
  )
}

export default PageS1
