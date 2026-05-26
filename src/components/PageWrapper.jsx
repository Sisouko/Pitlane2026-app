import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

export default function PageWrapper({ children }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      gsap.fromTo(
        ".page-wrapper",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
      )
    },
    { scope: ref },
  )

  return (
    <div className="page-wrapper" ref={ref}>
      {children}
    </div>
  )
}
