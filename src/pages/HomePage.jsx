import { lazy, Suspense, useRef } from "react"
import Countdown from "../components/Countdown"
import { useNextRace } from "../hooks/useRaces"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import PageWrapper from "../components/PageWrapper"

const F1CarScene = lazy(() => import("../three/F1CarScene"))
const SpeedParticles = lazy(() => import("../three/SpeedParticles"))

function formatDateRange(startIso, endIso) {
  const start = new Date(startIso)
  const end = new Date(endIso)
  const opts = { month: "short", day: "2-digit" }
  const s = start.toLocaleDateString("en-US", opts)
  const e = end.toLocaleDateString("en-US", opts)
  return `${s} – ${e}`
}

export default function HomePage() {
  const nextRace = useNextRace()
  const containerRef = useRef(null)

  useGSAP(
    () => {
      gsap.from(
        [
          ".hero-badge",
          ".hero-title",
          ".hero-circuit",
          ".hero-countdown",
          ".hero-card",
        ],
        {
          y: 60,
          opacity: 0,
          stagger: 0.12,
          duration: 0.85,
          ease: "power3.out",
        },
      )
    },
    { scope: containerRef },
  )

  if (!nextRace) {
    return <div className="page-placeholder">No upcoming race</div>
  }

  return (
    <PageWrapper>
      <div className="home" ref={containerRef}>
        <div className="home-left">
          <div className="hero-badge">
            ROUND {nextRace.round} · NEXT RACE
          </div>

          <h1 className="hero-title">{nextRace.name}</h1>
          <p className="hero-circuit">{nextRace.circuit}</p>

          <div className="hero-countdown">
            <Countdown targetDate={nextRace.dateStart} />
          </div>

          <div className="hero-card">
            <div className="hero-card-top">
              <div className="hero-round-chip">R{nextRace.round}</div>
              <div className="hero-card-meta">
                <div className="hero-card-name">{nextRace.name}</div>
                <div className="hero-card-circuit">{nextRace.circuit}</div>
              </div>
              <div className="hero-card-dates">
                {formatDateRange(nextRace.dateStart, nextRace.dateEnd)}
              </div>
            </div>
          </div>
        </div>

        <div className="home-right">
          <div className="home-right-hero">
            <div className="home-right-radial" aria-hidden="true" />

            <Suspense fallback={null}>
              <SpeedParticles />
            </Suspense>

            <div className="home-right-canvas">
              <Suspense fallback={null}>
                <F1CarScene />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
