import { createContext, useContext, useEffect, useState } from "react"

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("pitlane_favorites")) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem("pitlane_favorites", JSON.stringify(favorites))
  }, [favorites])

  function addFavorite(race) {
    setFavorites((prev) =>
      prev.find((r) => r.raceId === race.raceId) ? prev : [...prev, race],
    )
  }

  function removeFavorite(raceId) {
    setFavorites((prev) => prev.filter((r) => r.raceId !== raceId))
  }

  function isFavorite(raceId) {
    return favorites.some((r) => r.raceId === raceId)
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error("useFavorites must be inside FavoritesProvider")
  return ctx
}
