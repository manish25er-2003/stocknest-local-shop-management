import { useEffect, useState } from 'react'
import { subscribeToProducts } from '../firebase/products.js'

export default function useProducts(userId, isAdmin = false) {
  const [state, setState] = useState(() => ({
    error: null,
    products: [],
    status: userId ? 'loading' : 'ready',
    userId,
  }))

  useEffect(() => {
    if (!userId) return undefined

    let active = true
    let unsubscribe

    subscribeToProducts(
      userId,
      isAdmin,
      (products) => {
        if (active) setState({ error: null, products, status: 'ready', userId })
      },
      (error) => {
        console.error('Could not load StockNest products.', error)
        if (active) setState({ error, products: [], status: 'error', userId })
      },
    )
      .then((stopListening) => {
        unsubscribe = stopListening
        if (!active) unsubscribe()
      })
      .catch((error) => {
        console.error('Could not subscribe to StockNest products.', error)
        if (active) setState({ error, products: [], status: 'error', userId })
      })

    return () => {
      active = false
      unsubscribe?.()
    }
  }, [isAdmin, userId])

  if (state.userId !== userId) {
    return {
      error: null,
      products: [],
      status: userId ? 'loading' : 'ready',
    }
  }
  return state
}
