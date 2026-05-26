import { NavLink } from "react-router-dom"
import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { useRaces } from "../hooks/useRaces"

function Navbar() {
  const races = useRaces()
  const completedCount = races.filter(
    (race) => new Date(race.dateStart) < new Date(),
  ).length
  const pct = ((completedCount / 24) * 100).toFixed(1)
  const barRef = useRef(null)

  useGSAP(
    () => {
      gsap.to(barRef.current, {
        width: pct + "%",
        duration: 1.5,
        ease: "power2.out",
        delay: 0.8,
      })
    },
    { scope: barRef },
  )

  return (
    <>
      <header className="navbar">
        <div className="navbar-logo">PITLANE</div>
        <nav className="navbar-nav">
          <NavLink to="/" className="navbar-link">
            Home
          </NavLink>
          <NavLink to="/calendrier" className="navbar-link">
            Calendar
          </NavLink>
          <NavLink to="/mongarage" className="navbar-link">
            Garage
          </NavLink>
          <NavLink to="/masaison" className="navbar-link">
            Season
          </NavLink>
        </nav>
        <div aria-hidden="true" />
      </header>
      <div className="progress-track">
        <div className="progress-fill" ref={barRef} style={{ width: "0%" }} />
      </div>
    </>
  )
}

export default Navbar
