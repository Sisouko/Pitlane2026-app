import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

function flipDigit(ref) {
  if (!ref.current) return
  gsap.fromTo(
    ref.current,
    { y: -20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.22, ease: "power2.out" },
  )
}

export default function Countdown({ targetDate }) {
  const daysRef = useRef(null)
  const hoursRef = useRef(null)
  const minutesRef = useRef(null)
  const secondsRef = useRef(null)

  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const tick = () => {
      const diff = new Date(targetDate) - new Date()
      const clamped = Math.max(0, diff)

      const days = Math.floor(clamped / (1000 * 60 * 60 * 24))
      const hours = Math.floor((clamped / (1000 * 60 * 60)) % 24)
      const minutes = Math.floor((clamped / (1000 * 60)) % 60)
      const seconds = Math.floor((clamped / 1000) % 60)

      setTime({ days, hours, minutes, seconds })
    }

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  const prev = useRef(time)

  useEffect(() => {
    if (time.days !== prev.current.days) flipDigit(daysRef)
    prev.current = { ...prev.current, days: time.days }
  }, [time.days])

  useEffect(() => {
    if (time.hours !== prev.current.hours) flipDigit(hoursRef)
    prev.current = { ...prev.current, hours: time.hours }
  }, [time.hours])

  useEffect(() => {
    if (time.minutes !== prev.current.minutes) flipDigit(minutesRef)
    prev.current = { ...prev.current, minutes: time.minutes }
  }, [time.minutes])

  useEffect(() => {
    if (time.seconds !== prev.current.seconds) flipDigit(secondsRef)
    prev.current = { ...prev.current, seconds: time.seconds }
  }, [time.seconds])

  return (
    <div style={{ display: "flex", gap: 12 }}>
      <div className="countdown-block">
        <div className="countdown-midline" aria-hidden="true" />
        <span
          ref={daysRef}
          className="countdown-digit"
          data-prev={String(prev.current.days)}
        >
          {String(time.days).padStart(2, "0")}
        </span>
        <div className="countdown-label">DAYS</div>
      </div>

      <div className="countdown-block">
        <div className="countdown-midline" aria-hidden="true" />
        <span
          ref={hoursRef}
          className="countdown-digit"
          data-prev={String(prev.current.hours)}
        >
          {String(time.hours).padStart(2, "0")}
        </span>
        <div className="countdown-label">HRS</div>
      </div>

      <div className="countdown-block">
        <div className="countdown-midline" aria-hidden="true" />
        <span
          ref={minutesRef}
          className="countdown-digit"
          data-prev={String(prev.current.minutes)}
        >
          {String(time.minutes).padStart(2, "0")}
        </span>
        <div className="countdown-label">MIN</div>
      </div>

      <div className="countdown-block">
        <div className="countdown-midline" aria-hidden="true" />
        <span
          ref={secondsRef}
          className="countdown-digit"
          data-prev={String(prev.current.seconds)}
        >
          {String(time.seconds).padStart(2, "0")}
        </span>
        <div className="countdown-label">SEC</div>
      </div>
    </div>
  )
}
