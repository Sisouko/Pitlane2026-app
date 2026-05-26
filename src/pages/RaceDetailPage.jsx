import { useState } from "react"
import { useGSAP } from "@gsap/react"
import { useNavigate, useParams } from "react-router-dom"
import { useRaceById } from "../hooks/useRaces"
import { getFlagEmoji } from "../utils/flagEmoji"
import { useFavorites } from "../context/FavoritesContext"
import { useSession } from "../context/SeasonContext"
import "../styles/RaceDetailPage.css"
import PageWrapper from "../components/PageWrapper"

const DRIVERS = ["Norris", "Verstappen", "Leclerc"]

export default function RaceDetailPage() {
  const navigate = useNavigate()
  const { raceId } = useParams()
  const race = useRaceById(raceId)
  const { addFavorite, isFavorite } = useFavorites()
  const { addWatched, isWatched } = useSession()
  const [selectedDriver, setSelectedDriver] = useState("Verstappen")

  if (!race) {
    return (
      <PageWrapper>
        <div className="race-not-found">
          <p>Race not found</p>
          <button type="button" onClick={() => navigate(-1)}>
            ← Back to Calendar
          </button>
        </div>
      </PageWrapper>
    )
  }

  const favorite = isFavorite(race.raceId)
  const watched = isWatched(race.raceId)

  return (
    <PageWrapper>
      <div className="race-detail-page">
        <button
          type="button"
          className="race-back-button"
          onClick={() => navigate(-1)}
        >
          ← Back to Calendar
        </button>

        <div className="race-header-block">
          <div>
            <h1 className="race-header-title">{race.name}</h1>
            <p className="race-header-subtitle">
              {getFlagEmoji(race.countryCode)} {race.circuit} · {race.country}
            </p>
          </div>
          <div className="race-round-chip">
            R{String(race.round).padStart(2, "0")}
          </div>
        </div>

      <div className="race-info-grid">
        <div className="race-info-row">
          <span className="race-info-label">Date</span>
          <span className="race-info-value">
            {race.dateStart} – {race.dateEnd}
          </span>
        </div>
        <div className="race-info-row">
          <span className="race-info-label">Laps</span>
          <span className="race-info-value">{race.laps}</span>
        </div>
        <div className="race-info-row">
          <span className="race-info-label">Distance</span>
          <span className="race-info-value">{race.distanceKm} km</span>
        </div>
        <div className="race-info-row">
          <span className="race-info-label">Weekend</span>
          <span className="race-info-value">
            {race.isSprint ? "Sprint Weekend" : "Standard"}
          </span>
        </div>
        <div className="race-info-row">
          <span className="race-info-label">New circuit</span>
          <span className="race-info-value">
            {race.isNewCircuit ? (
              <span className="race-new-pill">Yes — Debut 2026</span>
            ) : (
              "No"
            )}
          </span>
        </div>
        <div className="race-info-row">
          <span className="race-info-label">Continent</span>
          <span className="race-info-value">{race.continent}</span>
        </div>
      </div>

      <p className="race-description">{race.description}</p>

      <div className="race-cta-group">
        <button
          type="button"
          className={`race-cta-primary ${favorite ? "race-cta-primary--saved" : ""}`}
          onClick={() => {
            if (!favorite) addFavorite(race)
          }}
        >
          {favorite ? "Saved to Garage ✓" : "Add to My Garage"}
        </button>
        <button
          type="button"
          className={`race-cta-secondary ${watched ? "race-cta-secondary--watched" : ""}`}
          onClick={() => {
            if (!watched) addWatched(race)
          }}
        >
          {watched ? "Watched ✓" : "Mark as Watched ✓"}
        </button>
      </div>

      <div className="race-driver-vote">
        <p className="race-driver-label">Driver of the Day</p>
        <div className="race-driver-pills">
          {DRIVERS.map((driver) => {
            const isSelected = selectedDriver === driver
            return (
              <button
                key={driver}
                type="button"
                className={`race-driver-pill ${isSelected ? "race-driver-pill--active" : "race-driver-pill--inactive"}`}
                onClick={() => setSelectedDriver(driver)}
              >
                {driver}
              </button>
            )
          })}
        </div>
      </div>
      </div>
    </PageWrapper>
  )
}
