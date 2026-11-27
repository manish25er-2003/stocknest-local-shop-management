import { useEffect, useRef } from 'react'
import { Download, Plus, Share, Smartphone, SquarePlus, X } from 'lucide-react'
import './InstallAppCard.css'

function InstallInstructions({ mode, onClose, error }) {
  const closeButtonRef = useRef(null)
  const isIOS = mode === 'ios'

  useEffect(() => {
    closeButtonRef.current?.focus()

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  const steps = isIOS
    ? [
        { icon: Share, text: 'Tap the Share icon in Safari.' },
        { icon: SquarePlus, text: 'Select “Add to Home Screen”.' },
        { icon: Plus, text: 'Tap “Add” to finish.' },
      ]
    : [
        { icon: Smartphone, text: 'Open your browser menu.' },
        { icon: SquarePlus, text: 'Choose “Install app” or “Add to Home Screen”.' },
        { icon: Plus, text: 'Confirm to add StockNest to your device.' },
      ]

  return (
    <div className="pwa-dialog-backdrop">
      <section
        aria-describedby="pwa-install-instructions"
        aria-labelledby="pwa-install-title"
        aria-modal="true"
        className="pwa-instructions-dialog"
        role="dialog"
        tabIndex="-1"
      >
        <button
          aria-label="Close install instructions"
          className="pwa-dialog-close"
          onClick={onClose}
          ref={closeButtonRef}
          type="button"
        >
          <X aria-hidden="true" size={18} />
        </button>
        <span className="pwa-dialog-icon">
          <Download aria-hidden="true" size={23} />
        </span>
        <p className="pwa-dialog-kicker">STOCKNEST APP</p>
        <h2 id="pwa-install-title">
          {isIOS ? 'Add StockNest to your Home Screen' : 'Install StockNest from your browser'}
        </h2>
        <p className="pwa-dialog-description" id="pwa-install-instructions">
          {isIOS
            ? 'Safari uses its Share menu to add websites as apps. This does not use a one-click install prompt.'
            : 'One-tap installation is not available in this browser right now. You can use its built-in install option instead.'}
        </p>
        <ol className="pwa-instruction-steps">
          {steps.map(({ icon: Icon, text }, index) => (
            <li key={text}>
              <span className="pwa-step-icon"><Icon aria-hidden="true" size={18} /></span>
              <span className="pwa-step-number">{index + 1}</span>
              <span>{text}</span>
            </li>
          ))}
        </ol>
        {error && <p className="pwa-install-error" role="alert">{error}</p>}
        <button className="pwa-dialog-done" onClick={onClose} type="button">
          Got it
        </button>
      </section>
    </div>
  )
}

export default function InstallAppCard({ installState }) {
  const {
    closeInstructions,
    dismissInstallCard,
    install,
    installError,
    instructionsMode,
    isPrompting,
    showInstallCard,
  } = installState

  return (
    <>
      {showInstallCard && (
        <aside aria-label="Install StockNest" className="pwa-install-card">
          <img alt="" className="pwa-install-logo" height="42" src="/stocknest-logo.png" width="42" />
          <span className="pwa-install-copy">
            <strong>StockNest</strong>
            <span>Your shop, always at your fingertips.</span>
          </span>
          <button
            className="pwa-install-action"
            disabled={isPrompting}
            onClick={install}
            type="button"
          >
            {isPrompting ? 'Opening…' : 'Install App'}
          </button>
          <button
            aria-label="Not now"
            className="pwa-install-dismiss"
            onClick={dismissInstallCard}
            type="button"
          >
            <X aria-hidden="true" size={17} />
          </button>
        </aside>
      )}
      {instructionsMode && (
        <InstallInstructions
          error={installError}
          mode={instructionsMode}
          onClose={closeInstructions}
        />
      )}
    </>
  )
}
