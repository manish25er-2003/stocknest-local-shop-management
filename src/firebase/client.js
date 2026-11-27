const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

const missingConfig = Object.entries(firebaseConfig)
  .filter(([, value]) => !value)
  .map(([key]) => `VITE_FIREBASE_${key.replace(/[A-Z]/g, (letter) => `_${letter}`).toUpperCase()}`)

export const firebaseConfigError = missingConfig.length
  ? `Missing configuration: ${missingConfig.join(', ')}.`
  : null

let authServicesPromise
let firestoreServicePromise
let servicesPromise
let analyticsServicePromise

export function getFirebaseAuth() {
  if (firebaseConfigError) {
    return Promise.reject(new Error(firebaseConfigError))
  }

  if (!authServicesPromise) {
    authServicesPromise = Promise.all([import('firebase/app'), import('firebase/auth')]).then(
      ([appSdk, authSdk]) => {
        const app = appSdk.initializeApp(firebaseConfig)

        return {
          app,
          auth: authSdk.getAuth(app),
        }
      },
    )
  }

  return authServicesPromise
}

export function getFirebaseDatabase() {
  if (firebaseConfigError) {
    return Promise.reject(new Error(firebaseConfigError))
  }

  if (!firestoreServicePromise) {
    firestoreServicePromise = Promise.all([
      getFirebaseAuth(),
      import('firebase/firestore'),
    ]).then(([authServices, firestoreSdk]) => ({
      db: firestoreSdk.getFirestore(authServices.app),
    }))
  }

  return firestoreServicePromise
}

export function getFirebaseServices() {
  if (firebaseConfigError) {
    return Promise.reject(new Error(firebaseConfigError))
  }

  if (!servicesPromise) {
    servicesPromise = Promise.all([
      getFirebaseAuth(),
      getFirebaseDatabase(),
      import('firebase/functions'),
      import('firebase/storage'),
    ]).then(([authServices, firestoreServices, functionsSdk, storageSdk]) => {
      return {
        ...authServices,
        ...firestoreServices,
        functions: functionsSdk.getFunctions(authServices.app),
        storage: storageSdk.getStorage(authServices.app),
      }
    })
  }

  return servicesPromise
}

export function getFirebaseAnalytics() {
  if (firebaseConfigError) {
    return Promise.reject(new Error(firebaseConfigError))
  }

  if (!firebaseConfig.measurementId) {
    return Promise.resolve(null)
  }

  if (!analyticsServicePromise) {
    analyticsServicePromise = Promise.all([
      getFirebaseAuth(),
      import('firebase/analytics'),
    ]).then(async ([authServices, analyticsSdk]) => {
      if (!(await analyticsSdk.isSupported())) return null
      return analyticsSdk.getAnalytics(authServices.app)
    })
  }

  return analyticsServicePromise
}
