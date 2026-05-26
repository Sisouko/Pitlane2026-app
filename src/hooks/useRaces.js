import races from "../data/races.json"

export function useRaces() {
  return races
}

export function useNextRace() {
  const now = new Date()
  return races.find((race) => new Date(race.dateStart) > now)
}

export function useRaceById(raceId) {
  return races.find((race) => race.raceId === raceId)
}
