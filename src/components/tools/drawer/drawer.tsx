// Style
import style from "./styles/drawer.module.scss"

//Components
import Image from "next/image"
import { Drawer } from "antd"

// Icons
import closeIcon from "../../../../public/icons/closeIcon.svg"

// Types
import { DrawerProps } from "@/utils/types"

// Hooks
import { useTranslations, useLocale } from "next-intl"

const DrawerS1: React.FC<DrawerProps> = ({ children, title, onClose, open }): JSX.Element => {
  const t = useTranslations("Common")
  const locale = useLocale()

  return (
    <>
      <Drawer
        title={title}
        onClose={onClose}
        open={open}
        rootClassName={style.drawer}
        closeIcon={<Image src={closeIcon} alt={t("Close")} />}
        placement={locale === "ar" ? "right" : "left"}
      >
        {children}
      </Drawer>
    </>
  )
}

export default DrawerS1
