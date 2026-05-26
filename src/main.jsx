import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import Flip from "gsap/Flip"
import "./styles/global.css"
import { FavoritesProvider } from "./context/FavoritesContext"
import { SeasonProvider } from "./context/SeasonContext"
import { ThemeProvider } from "./context/ThemeContext"

gsap.registerPlugin(ScrollTrigger, Flip)

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <FavoritesProvider>
      <SeasonProvider>
        <App />
      </SeasonProvider>
    </FavoritesProvider>
  </ThemeProvider>,
)
