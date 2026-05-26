import { createContext, useContext, useEffect, useState } from "react"

const SeasonContext = createContext(null)

export function SeasonProvider({ children }) {
  const [watched, setWatched] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("pitlane_watched")) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem("pitlane_watched", JSON.stringify(watched))
  }, [watched])

  function addWatched(race) {
    setWatched((prev) =>
      prev.find((r) => r.raceId === race.raceId)
        ? prev
        : [...prev, { ...race, watchedAt: Date.now() }],
    )
  }

  function removeWatched(raceId) {
    setWatched((prev) => prev.filter((r) => r.raceId !== raceId))
  }

  function isWatched(raceId) {
    return watched.some((r) => r.raceId === raceId)
  }

  return (
    <SeasonContext.Provider
      value={{ watched, addWatched, removeWatched, isWatched }}
    >
      {children}
    </SeasonContext.Provider>
  )
}

export function useSeason() {
  const ctx = useContext(SeasonContext)
  if (!ctx) throw new Error("useSeason must be inside SeasonProvider")
  return ctx
}

// Alias kept for compatibility with earlier naming in app code.
export const useSession = useSeason
