import { useCallback, useEffect, useState } from 'react'

const DISMISSED_KEY = 'stocknest:pwa-install-dismissed:v1'

function getDeviceInfo() {
  const userAgent = navigator.userAgent || ''
  const isIPad = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  const isIOS = /iPad|iPhone|iPod/i.test(userAgent) || isIPad
  const isAndroid = /Android/i.test(userAgent)
  const hasCoarseMobilePointer =
    window.matchMedia?.('(max-width: 767px) and (pointer: coarse)').matches ?? false

  return { isIOS, isMobile: isIOS || isAndroid || hasCoarseMobilePointer }
}

function isRunningStandalone() {
  return (
    window.matchMedia?.('(display-mode: standalone)').matches === true ||
    navigator.standalone === true
  )
}

function readDismissal() {
  try {
    return window.localStorage.getItem(DISMISSED_KEY) === 'true'
  } catch (error) {
    console.warn('Could not read the StockNest install-card preference.', error)
    return false
  }
}

export default function usePWAInstall() {
  const [deviceInfo, setDeviceInfo] = useState(getDeviceInfo)
  const [isInstalled, setIsInstalled] = useState(isRunningStandalone)
  const [isDismissed, setIsDismissed] = useState(readDismissal)
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [instructionsMode, setInstructionsMode] = useState(null)
  const [isPrompting, setIsPrompting] = useState(false)
  const [installError, setInstallError] = useState('')

  useEffect(() => {
    const displayMode = window.matchMedia('(display-mode: standalone)')
    const updateDeviceInfo = () => setDeviceInfo(getDeviceInfo())
    const updateInstalledState = () => {
      setIsInstalled(displayMode.matches || navigator.standalone === true)
    }
    const handleBeforeInstallPrompt = (event) => {
      if (!getDeviceInfo().isMobile) {
        return
      }

      event.preventDefault()
      setDeferredPrompt(event)
    }
    const handleAppInstalled = () => {
      setIsInstalled(true)
      setDeferredPrompt(null)
      setInstructionsMode(null)
      setIsDismissed(false)

      try {
        window.localStorage.removeItem(DISMISSED_KEY)
      } catch (error) {
        console.error('Could not clear the StockNest install-card preference.', error)
        setInstallError('StockNest was installed, but this browser could not update saved preferences.')
      }
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)
    window.addEventListener('resize', updateDeviceInfo, { passive: true })
    displayMode.addEventListener?.('change', updateInstalledState)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
      window.removeEventListener('resize', updateDeviceInfo)
      displayMode.removeEventListener?.('change', updateInstalledState)
    }
  }, [])

  const dismissInstallCard = useCallback(() => {
    setIsDismissed(true)

    try {
      window.localStorage.setItem(DISMISSED_KEY, 'true')
    } catch (error) {
      console.error('Could not save the StockNest install-card preference.', error)
      setInstallError('Your browser could not save this preference, so the install card may appear again.')
    }
  }, [])

  const install = useCallback(async () => {
    setInstallError('')

    if (isInstalled) {
      return 'installed'
    }

    if (deviceInfo.isIOS) {
      setInstructionsMode('ios')
      return 'instructions'
    }

    if (!deviceInfo.isMobile) {
      return 'unsupported'
    }

    if (!deferredPrompt) {
      setInstructionsMode('browser')
      return 'instructions'
    }

    const prompt = deferredPrompt
    setDeferredPrompt(null)
    setIsPrompting(true)

    try {
      await prompt.prompt()
      const choice = await prompt.userChoice

      return choice.outcome
    } catch (error) {
      console.error('The browser failed to open the StockNest install prompt.', error)
      setInstallError('The browser could not open installation. Use the browser menu to install StockNest.')
      setInstructionsMode('browser')
      return 'error'
    } finally {
      setIsPrompting(false)
    }
  }, [deferredPrompt, deviceInfo.isIOS, deviceInfo.isMobile, isInstalled])

  const closeInstructions = useCallback(() => setInstructionsMode(null), [])
  const showInstallCard =
    deviceInfo.isMobile &&
    !isInstalled &&
    !isDismissed &&
    (deviceInfo.isIOS || Boolean(deferredPrompt))

  return {
    canPrompt: Boolean(deferredPrompt),
    closeInstructions,
    dismissInstallCard,
    install,
    installError,
    instructionsMode,
    isIOS: deviceInfo.isIOS,
    isInstalled,
    isMobile: deviceInfo.isMobile,
    isPrompting,
    showInstallCard,
  }
}
