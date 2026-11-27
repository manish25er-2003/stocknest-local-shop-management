const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const missingConfig = Object.entries(firebaseConfig)
  .filter(([, value]) => !value)
  .map(([key]) => `VITE_FIREBASE_${key.replace(/[A-Z]/g, (letter) => `_${letter}`).toUpperCase()}`)

export const firebaseConfigError = missingConfig.length
  ? `Missing configuration: ${missingConfig.join(', ')}.`
  : null

let servicesPromise

export function getFirebaseServices() {
  if (firebaseConfigError) {
    return Promise.reject(new Error(firebaseConfigError))
  }

  if (!servicesPromise) {
    servicesPromise = Promise.all([
      import('firebase/app'),
      import('firebase/auth'),
      import('firebase/firestore'),
      import('firebase/functions'),
      import('firebase/storage'),
    ]).then(([appSdk, authSdk, firestoreSdk, functionsSdk, storageSdk]) => {
      const app = appSdk.initializeApp(firebaseConfig)

      return {
        app,
        auth: authSdk.getAuth(app),
        db: firestoreSdk.getFirestore(app),
        functions: functionsSdk.getFunctions(app),
        storage: storageSdk.getStorage(app),
      }
    })
  }

  return servicesPromise
}
