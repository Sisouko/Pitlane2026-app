import { createContext, useContext, useEffect, useState } from "react"

const ThemeContext = createContext(null)

function getInitialTheme() {
  try {
    const stored = JSON.parse(localStorage.getItem("pitlane_theme"))
    return stored === "light" ? "light" : "dark"
  } catch {
    return "dark"
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const initial = getInitialTheme()
    document.documentElement.setAttribute("data-theme", initial)
    return initial
  })

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
    localStorage.setItem("pitlane_theme", JSON.stringify(theme))
  }, [theme])

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be inside ThemeProvider")
  return ctx
}
