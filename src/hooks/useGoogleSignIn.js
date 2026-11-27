import { useCallback, useEffect, useState } from 'react'
import { getAuthErrorMessage } from '../auth/authErrors.js'
import { getFirebaseAuth } from '../firebase/client.js'

const redirectFallbackCodes = new Set([
  'auth/operation-not-supported-in-this-environment',
  'auth/popup-blocked',
])

export default function useGoogleSignIn() {
  const [error, setError] = useState('')
  const [isSigningIn, setIsSigningIn] = useState(false)

  useEffect(() => {
    let active = true

    getFirebaseAuth()
      .then(async ({ auth }) => {
        const { getRedirectResult } = await import('firebase/auth')
        await getRedirectResult(auth)
      })
      .catch((redirectError) => {
        if (!active) return
        console.error('StockNest Google sign-in redirect failed.', redirectError)
        setError(getAuthErrorMessage(redirectError, 'google'))
      })

    return () => {
      active = false
    }
  }, [])

  const signInWithGoogle = useCallback(async (rememberMe = true) => {
    setError('')
    setIsSigningIn(true)

    try {
      const { auth } = await getFirebaseAuth()
      const {
        GoogleAuthProvider,
        browserLocalPersistence,
        browserSessionPersistence,
        setPersistence,
        signInWithPopup,
        signInWithRedirect,
      } = await import('firebase/auth')

      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence,
      )

      const provider = new GoogleAuthProvider()
      provider.setCustomParameters({ prompt: 'select_account' })

      const isTouchMac = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
      const isMobileBrowser =
        navigator.userAgentData?.mobile
        || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
        || isTouchMac
      if (isMobileBrowser) {
        await signInWithRedirect(auth, provider)
        return
      }

      try {
        await signInWithPopup(auth, provider)
      } catch (popupError) {
        if (!redirectFallbackCodes.has(popupError?.code)) throw popupError
        await signInWithRedirect(auth, provider)
      }
    } catch (signInError) {
      if (signInError?.code === 'auth/popup-closed-by-user') return
      console.error('StockNest Google sign-in failed.', signInError)
      setError(getAuthErrorMessage(signInError, 'google'))
    } finally {
      setIsSigningIn(false)
    }
  }, [])

  return { error, isSigningIn, signInWithGoogle }
}
