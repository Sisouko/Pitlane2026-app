import "./RaceCard.css"
import { getFlagEmoji } from "../utils/flagEmoji"

const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

function parseISO(iso) {
  const [y, m, d] = iso.split("-").map(Number)
  return new Date(y, (m ?? 1) - 1, d ?? 1)
}

function formatWeekendRange(dateStart, dateEnd) {
  const s = parseISO(dateStart)
  const e = parseISO(dateEnd)
  const sm = MONTH_SHORT[s.getMonth()]
  const sd = String(s.getDate())
  const em = MONTH_SHORT[e.getMonth()]
  const ed = String(e.getDate())
  if (
    s.getFullYear() === e.getFullYear() &&
    s.getMonth() === e.getMonth()
  ) {
    return `${sm} ${sd}–${ed}`
  }
  return `${sm} ${sd} – ${em} ${ed}`
}

export default function RaceCard({
  race,
  onClick,
  showRemove = false,
  onRemove,
  isNextRace = false,
}) {
  const flag = getFlagEmoji(race.countryCode)
  const dateLabel = formatWeekendRange(race.dateStart, race.dateEnd)

  return (
    <div
      className={`race-card${isNextRace ? " race-card--next" : ""}`}
      onClick={onClick}
      role="presentation"
    >
      {isNextRace && (
        <div className="race-card-next-badge" aria-label="Next race">
          NEXT RACE &gt;
        </div>
      )}

      <div className="race-card-row race-card-row--top">
        <span className="race-chip">
          R{String(race.round).padStart(2, "0")}
        </span>
        <div className="race-card-action">
          {showRemove ? (
            <button
              type="button"
              className="race-remove-btn"
              aria-label="Remove race"
              onClick={(ev) => {
                ev.stopPropagation()
                if (onRemove) onRemove()
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 9v11m6-11v11M5 7h14M10 7V5h4v2M8 21h8a2 2 0 002-2V7H6v12a2 2 0 002 2z"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="race-bookmark-svg"
              aria-hidden
            >
              <path
                d="M6 4h12v17l-6-5-6 5V4z"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      </div>

      <div className="race-card-heading">
        <span className="race-flag" aria-hidden>
          {flag}
        </span>
        <span className="race-name">{race.name}</span>
      </div>

      <div className="race-circuit">{race.circuit}</div>

      <div className="race-card-row race-card-row--bottom">
        <span className="race-dates">{dateLabel}</span>
        <div className="race-badges">
          {race.isSprint ? (
            <span className="race-pill race-pill--sprint">Sprint</span>
          ) : null}
          {race.isNewCircuit ? (
            <span className="race-pill race-pill--new">New Circuit</span>
          ) : null}
        </div>
      </div>

      <svg
        className="race-track-mini"
        viewBox="0 0 80 52"
        fill="none"
        aria-hidden
      >
        <path
          d="M18 43c0-26 54-51 72-51 46 29-14 71-72 71-62 11-71-62-21-71z"
          stroke="#73aee0"
          strokeWidth="3"
          strokeLinejoin="round"
          opacity="0.58"
          transform="rotate(-8 42 41)"
          fill="none"
        />
      </svg>
    </div>
  )
}
