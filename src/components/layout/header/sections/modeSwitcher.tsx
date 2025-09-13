// Components
import Image from "next/image"
import { Switch } from "antd"

// Hooks
import { useEffect, useState } from "react"
import Cookies from "js-cookie"

// Icons
import modeIcon from "../../../../../public/icons/modeIcon.svg"

const ModeSwitcher = () => {
  const [isDarkMode, setIsDarkMode] = useState(false)

  const switchModeHandler = (checked: boolean) => {
    setIsDarkMode(checked)
    if (checked) {
      document.body.classList.add("dark-mode")
      Cookies.set("theme", "dark")
    } else {
      document.body.classList.remove("dark-mode")
      Cookies.set("theme", "light")
    }
  }

  useEffect(() => {
    const theme = Cookies.get("theme")

    if (theme) {
      const isDark = theme === "dark"

      setIsDarkMode(isDark)

      if (isDark) {
        document.body.classList.add("dark-mode")
      } else {
        document.body.classList.remove("dark-mode")
      }
    } else {
      const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
      setIsDarkMode(systemPrefersDark)
      if (systemPrefersDark) {
        document.body.classList.add("dark-mode")
        Cookies.set("theme", "dark")
      } else {
        document.body.classList.remove("dark-mode")
        Cookies.set("theme", "light")
      }
    }
  }, [])

  return (
    <div className="modeSwitcher flexCenter">
      <div className="icon flex">
        <Image src={modeIcon} alt="light" />
      </div>
      <Switch checked={isDarkMode} onChange={switchModeHandler} />
    </div>
  )
}

export default ModeSwitcher
