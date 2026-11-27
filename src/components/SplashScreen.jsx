import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import './SplashScreen.css'

const SPLASH_HOLD_MS = 3050
const SPLASH_EXIT_MS = 550

function SplashScreen() {
  const [isVisible, setIsVisible] = useState(
    () =>
      window.matchMedia('(max-width: 950px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    if (!isVisible) return undefined

    document.body.classList.add('stocknest-splash-open')
    const appContent = document.querySelector('.app-route-content')
    if (appContent) {
      appContent.inert = true
      appContent.setAttribute('aria-hidden', 'true')
    }

    const timer = window.setTimeout(() => setIsExiting(true), SPLASH_HOLD_MS)

    return () => {
      window.clearTimeout(timer)
      document.body.classList.remove('stocknest-splash-open')
      if (appContent) {
        appContent.inert = false
        appContent.removeAttribute('aria-hidden')
      }
    }
  }, [isVisible])

  useEffect(() => {
    if (!isExiting) return undefined

    const timer = window.setTimeout(() => setIsVisible(false), SPLASH_EXIT_MS)
    return () => window.clearTimeout(timer)
  }, [isExiting])

  if (!isVisible) return null

  return (
    <div
      aria-label="StockNest loading"
      aria-modal="true"
      className={`stocknest-splash${isExiting ? ' splash-exiting' : ''}`}
      role="dialog"
    >
      <div aria-hidden="true" className="splash-ambient splash-ambient-teal" />
      <div aria-hidden="true" className="splash-ambient splash-ambient-gold" />
      <div aria-hidden="true" className="splash-orbit splash-orbit-one" />
      <div aria-hidden="true" className="splash-orbit splash-orbit-two" />

      <button
        aria-label="Skip loading animation"
        autoFocus
        className="splash-skip"
        onClick={() => setIsExiting(true)}
        type="button"
      >
        Skip <ChevronRight aria-hidden="true" size={15} />
      </button>

      <div className="splash-content">
        <div className="splash-logo-stage">
          <div aria-hidden="true" className="splash-logo-glow" />
          <div className="splash-glass-pedestal">
            <div className="splash-logo-frame">
              <img
                alt=""
                className="splash-logo-image"
                height="256"
                src="/stocknest-logo.png"
                width="256"
              />
            </div>
          </div>
        </div>

        <div className="splash-brand">
          <h1>StockNest</h1>
          <p>Your shop. Your stock. Under control.</p>
        </div>

        <div className="splash-loader">
          <div aria-hidden="true" className="splash-loader-track">
            <span />
          </div>
          <div className="splash-loader-status">
            <span aria-hidden="true" className="splash-pulse-dot" />
            <span>Getting your shop ready</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SplashScreen
