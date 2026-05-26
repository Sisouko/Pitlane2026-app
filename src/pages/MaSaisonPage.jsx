import { useMemo, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useSession } from "../context/SeasonContext"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import "../styles/CalendrierPage.css"
import "../styles/GarageSeason.css"
import PageWrapper from "../components/PageWrapper"

const CONTINENTS = ["All", "Europe", "Asia", "Americas", "Oceania", "MiddleEast"]
const WEEKEND_TYPES = ["All", "Standard", "Sprint"]

function continentLabel(key) {
  if (key === "MiddleEast") return "Middle East"
  return key
}

export default function MaSaisonPage() {
  const containerRef = useRef(null)
  const navigate = useNavigate()
  const { watched, removeWatched } = useSession()

  const [continent, setContinent] = useState("All")
  const [weekendType, setWeekendType] = useState("All")

  const filteredWatched = useMemo(() => {
    let list = watched
    if (continent !== "All") {
      list = list.filter((race) => race.continent === continent)
    }
    if (weekendType === "Sprint") {
      list = list.filter((race) => race.isSprint === true)
    } else if (weekendType === "Standard") {
      list = list.filter((race) => race.isSprint === false)
    }
    return [...list].sort(
      (a, b) => new Date(a.dateStart) - new Date(b.dateStart),
    )
  }, [continent, weekendType, watched])

  useGSAP(
    () => {
      gsap.from(".timeline-item", {
        x: -45,
        opacity: 0,
        stagger: 0.09,
        duration: 0.6,
        ease: "power3.out",
      })
    },
    { scope: containerRef, dependencies: [filteredWatched] },
  )

  return (
    <PageWrapper>
      <div className="saison-page" ref={containerRef}>
        <h1 className="saison-title">My Season</h1>
        <p className="saison-subtitle">
          Races you've watched this season · {watched.length} races
        </p>

        <div className="filter-rows">
          <div className="filter-row">
            {CONTINENTS.map((c) => {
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
            {WEEKEND_TYPES.map((wt) => {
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

        {watched.length === 0 ? (
        <div className="garage-empty">
          <div className="garage-empty-circle">
            <svg
              width="56"
              height="56"
              viewBox="0 0 56 56"
              fill="none"
              aria-hidden
            >
              <rect
                x="15"
                y="18"
                width="26"
                height="20"
                rx="3"
                stroke="var(--text-muted)"
                strokeWidth="1.6"
              />
              <path
                d="M19 30h18M23 34h10"
                stroke="var(--text-muted)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M22 16h12"
                stroke="var(--text-muted)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h2 className="garage-empty-title">No races watched yet</h2>
          <p className="garage-empty-text">
            Mark races as watched from their detail page.
          </p>
          <button
            type="button"
            className="garage-empty-button"
            onClick={() => navigate("/calendrier")}
          >
            Go to Calendar →
          </button>
        </div>
        ) : (
        <div className="timeline-list">
          {filteredWatched.map((race) => (
            <div key={race.raceId} className="timeline-item">
              <div className="timeline-accent" />
              <div className="timeline-round-chip">
                R{String(race.round).padStart(2, "0")}
              </div>
              <div className="timeline-main">
                <div className="timeline-title">
                  <span className="timeline-flag">{race.countryCode}</span>
                  <span className="timeline-name">{race.name}</span>
                </div>
                <div className="timeline-dates">
                  {race.dateStart} – {race.dateEnd}
                </div>
              </div>
              <div className="timeline-spacer" />
              <div className="timeline-driver">
                {race.votedDriver ? (
                  <span className="timeline-driver-pill">{race.votedDriver}</span>
                ) : (
                  <span className="timeline-driver-empty">— no vote</span>
                )}
              </div>
              <button
                type="button"
                className="timeline-remove"
                aria-label="Remove watched race"
                onClick={() => removeWatched(race.raceId)}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M9 9v11m6-11v11M5 7h14M10 7V5h4v2M8 21h8a2 2 0 002-2V7H6v12a2 2 0 002 2z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
        )}
      </div>
    </PageWrapper>
  )
}
