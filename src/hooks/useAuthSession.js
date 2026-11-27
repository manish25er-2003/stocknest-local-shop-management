import { useEffect, useState } from 'react'
import { getFirebaseAuth } from '../firebase/client.js'

const unauthenticatedSession = {
  error: null,
  status: 'unauthenticated',
  user: null,
}

const loadingSession = {
  error: null,
  status: 'loading',
  user: null,
}

export default function useAuthSession(enabled = true) {
  const [state, setState] = useState(() => ({
    enabled,
    session: enabled ? loadingSession : unauthenticatedSession,
  }))

  useEffect(() => {
    if (!enabled) return undefined

    let isActive = true
    let unsubscribe

    getFirebaseAuth()
      .then(async ({ auth }) => {
        const { onAuthStateChanged } = await import('firebase/auth')

        if (!isActive) return

        unsubscribe = onAuthStateChanged(
          auth,
          (user) => {
            setState({
              enabled: true,
              session: {
                error: null,
                status: user ? 'authenticated' : 'unauthenticated',
                user,
              },
            })
          },
          (error) => {
            console.error('Could not read the StockNest authentication session.', error)
            setState({
              enabled: true,
              session: {
                error,
                status: 'unauthenticated',
                user: null,
              },
            })
          },
        )
      })
      .catch((error) => {
        if (!error?.message?.startsWith('Missing configuration:')) {
          console.error('Could not initialize StockNest authentication.', error)
        }
        if (isActive) {
          setState({
            enabled: true,
            session: {
              error,
              status: 'unauthenticated',
              user: null,
            },
          })
        }
      })

    return () => {
      isActive = false
      unsubscribe?.()
    }
  }, [enabled])

  if (!enabled) return unauthenticatedSession
  return state.enabled ? state.session : loadingSession
}
