import { useRef } from "react"
import { useNavigate } from "react-router-dom"
import gsap from "gsap"
import Flip from "gsap/Flip"
import { useGSAP } from "@gsap/react"
import RaceCard from "../components/RaceCard"
import { useFavorites } from "../context/FavoritesContext"
import "../styles/CalendrierPage.css"
import "../styles/GarageSeason.css"
import PageWrapper from "../components/PageWrapper"

export default function MonGaragePage() {
  const containerRef = useRef(null)
  const gridRef = useRef(null)
  const navigate = useNavigate()
  const { favorites, removeFavorite } = useFavorites()

  const sortedFavorites = [...favorites].sort(
    (a, b) => new Date(a.dateStart) - new Date(b.dateStart),
  )

  function handleRemove(raceId) {
    if (!gridRef.current) {
      removeFavorite(raceId)
      return
    }

    const state = Flip.getState(gridRef.current.querySelectorAll(".race-card"))
    removeFavorite(raceId)
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.45,
        ease: "power2.out",
        absolute: true,
        onLeave: (el) => gsap.to(el, { opacity: 0, scale: 0.8, duration: 0.2 }),
      })
    })
  }

  return (
    <PageWrapper>
      <div className="garage-page" ref={containerRef}>
        <h1 className="garage-title">My Garage</h1>
        <p className="garage-subtitle">
          Your saved races · {favorites.length} races saved
        </p>

        {favorites.length > 0 ? (
          <div ref={gridRef} className="race-grid">
            {sortedFavorites.map((race) => (
              <RaceCard
                key={race.raceId}
                race={race}
                showRemove={true}
                onRemove={() => handleRemove(race.raceId)}
                onClick={() => navigate("/calendrier/" + race.raceId)}
              />
            ))}
          </div>
        ) : (
          <div className="garage-empty">
            <div className="garage-empty-circle">
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                fill="none"
                aria-hidden
              >
                <circle
                  cx="28"
                  cy="28"
                  r="18"
                  stroke="var(--text-muted)"
                  strokeWidth="1.6"
                />
                <circle
                  cx="20"
                  cy="24"
                  r="3"
                  stroke="var(--text-muted)"
                  strokeWidth="1.4"
                />
                <circle
                  cx="36"
                  cy="24"
                  r="3"
                  stroke="var(--text-muted)"
                  strokeWidth="1.4"
                />
                <path
                  d="M18 34c3.5-3 7.5-4.5 10-4.5S34.5 31 38 34"
                  stroke="var(--text-muted)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h2 className="garage-empty-title">Your garage is empty</h2>
            <p className="garage-empty-text">
              Save races from the calendar to see them here.
            </p>
            <button
              type="button"
              className="garage-empty-button"
              onClick={() => navigate("/calendrier")}
            >
              Browse Calendar →
            </button>
          </div>
        )}
      </div>
    </PageWrapper>
  )
}
