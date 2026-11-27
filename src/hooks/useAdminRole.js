import { useEffect, useState } from 'react'

export default function useAdminRole(user) {
  const [roleState, setRoleState] = useState({
    error: null,
    isAdmin: false,
    status: 'loading',
    userId: null,
  })

  useEffect(() => {
    if (!user) return undefined

    let active = true
    user.getIdTokenResult()
      .then(({ claims }) => {
        if (!active) return
        setRoleState({
          error: null,
          isAdmin: claims.role === 'admin',
          status: 'ready',
          userId: user.uid,
        })
      })
      .catch((error) => {
        console.error('Could not verify the StockNest account role.', error)
        if (!active) return
        setRoleState({
          error,
          isAdmin: false,
          status: 'error',
          userId: user.uid,
        })
      })

    return () => {
      active = false
    }
  }, [user])

  if (!user || roleState.userId !== user.uid) {
    return { error: null, isAdmin: false, status: user ? 'loading' : 'ready' }
  }
  return roleState
}
