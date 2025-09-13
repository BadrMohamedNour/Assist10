// Hooks
import { useMemo, useState } from "react"
import Cookies from "js-cookie"

const useDarkMode = () => {
  const [isDarkMode, setIsDarkMode] = useState(false)

  useMemo(() => {
    const checkDarkMode = () => {
      setIsDarkMode(Cookies.get("theme") === "dark")
    }
    checkDarkMode() // Run initially
    const observer = new MutationObserver(checkDarkMode)

    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] })

    return () => observer.disconnect() // Cleanup on unmount
  }, [])

  return isDarkMode
}

export default useDarkMode
