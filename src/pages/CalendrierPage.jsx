import "./../styles/CalendrierPage.css"
import { useEffect, useMemo, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import ScrollTrigger from "gsap/ScrollTrigger"
import RaceCard from "../components/RaceCard"
import { useNextRace, useRaces } from "../hooks/useRaces"
import PageWrapper from "../components/PageWrapper"

function continentLabel(continentKey) {
  if (continentKey === "MiddleEast") return "Middle East"
  return continentKey
}

export default function CalendrierPage() {
  const navigate = useNavigate()
  const containerRef = useRef(null)
  const gridRef = useRef(null)

  const races = useRaces()
  const nextRace = useNextRace()

  const [continent, setContinent] = useState("All")
  const [weekendType, setWeekendType] = useState("All")
  const continents = [
    "All",
    "Europe",
    "Asia",
    "Americas",
    "Oceania",
    "MiddleEast",
  ]
  const weekendTypes = ["All", "Standard", "Sprint"]

  const filteredRaces = useMemo(() => {
    let list = races
    if (continent !== "All") {
      list = list.filter((race) => race.continent === continent)
    }
    if (weekendType === "Sprint") {
      list = list.filter((race) => race.isSprint === true)
    } else if (weekendType === "Standard") {
      list = list.filter((race) => race.isSprint === false)
    }
    return list
  }, [continent, weekendType, races])

  useGSAP(
    () => {
      gsap.from(".race-card", {
        y: 50,
        opacity: 0,
        stagger: 0.07,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: { trigger: gridRef.current, start: "top 82%" },
      })
    },
    { scope: containerRef, dependencies: [filteredRaces] },
  )

  useEffect(() => {
    ScrollTrigger.refresh()
  }, [filteredRaces])

  return (
    <PageWrapper>
      <div className="calendrier-page" ref={containerRef}>
        <h1 className="calendrier-title">Calendrier des Courses</h1>
        <div className="calendrier-underline" aria-hidden />
        <p className="calendrier-subtitle">
          2026 Formula 1 World Championship · 24 rounds
        </p>

        <div className="filter-rows">
          <div className="filter-row">
            {continents.map((c) => {
              const active = continent === c
              return (
                <button
                  key={c}
                  type="button"
                  className={`filter-pill ${active ? "filter-pill--active" : "filter-pill--inactive"}`}
                  onClick={() => setContinent(c)}
                >
                  {continentLabel(c)}
                </button>
              )
            })}
          </div>
          <div className="filter-row">
            {weekendTypes.map((wt) => {
              const active = weekendType === wt
              let label = wt
              if (wt === "Standard") label = "Grand Prix"
              return (
                <button
                  key={wt}
                  type="button"
                  className={`filter-pill ${active ? "filter-pill--active" : "filter-pill--inactive"}`}
                  onClick={() => setWeekendType(wt)}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        <div ref={gridRef} className="race-grid">
          {filteredRaces.map((race) => (
            <RaceCard
              key={race.raceId}
              race={race}
              isNextRace={nextRace?.raceId === race.raceId}
              onClick={() => navigate("/calendrier/" + race.raceId)}
            />
          ))}
        </div>
      </div>
    </PageWrapper>
  )
}
