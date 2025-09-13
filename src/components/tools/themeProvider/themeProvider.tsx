"use client"

// Hooks
import { useEffect } from "react"
import Cookies from "js-cookie"

// Types
import { ReactNode } from "react"

const ThemeProvider = ({ children }: { children: ReactNode }): JSX.Element => {
  useEffect(() => {
    const theme = Cookies.get("theme")

    if (theme) {
      const isDark = theme === "dark"

      if (isDark) {
        document.body.classList.add("dark-mode")
      } else {
        document.body.classList.remove("dark-mode")
      }
    } else {
      const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
      if (systemPrefersDark) {
        document.body.classList.add("dark-mode")
        Cookies.set("theme", "dark")
      } else {
        document.body.classList.remove("dark-mode")
        Cookies.set("theme", "light")
      }
    }
  }, [])
  return <>{children}</>
}

export default ThemeProvider
