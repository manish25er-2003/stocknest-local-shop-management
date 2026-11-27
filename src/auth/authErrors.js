export function getAuthErrorMessage(error, action) {
  switch (error?.code) {
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists for this email. Sign in using its original method.'
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized for Firebase sign-in. Add it in Firebase Authentication settings.'
    case 'auth/popup-blocked':
      return 'The sign-in popup was blocked. Allow popups for this site and try again.'
    case 'auth/operation-not-allowed':
      return action === 'google'
        ? 'Google sign-in is disabled in Firebase Authentication.'
        : action === 'register'
          ? 'Account registration is disabled in Firebase Authentication.'
          : 'Email and password sign-in is disabled in Firebase Authentication.'
    case 'auth/invalid-email':
      return 'Enter a valid email address.'
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return action === 'reset'
        ? 'No account was found for that email address.'
        : 'The email or password is incorrect.'
    case 'auth/user-disabled':
      return 'This account has been disabled. Contact your shop administrator.'
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.'
    case 'auth/network-request-failed':
      return 'A network error interrupted sign-in. Check your connection and try again.'
    case 'auth/email-already-in-use':
      return 'An account already exists for this email. Try signing in instead.'
    case 'auth/weak-password':
      return 'Choose a stronger password with at least 6 characters.'
    default:
      if (error?.message?.startsWith('Missing configuration:')) {
        return 'Firebase is not configured. Add the values from .env.example to enable sign-in.'
      }

      if (action === 'reset') {
        return 'Could not send the reset email. Check your connection and try again.'
      }
      if (action === 'register') {
        return 'Could not create an account. Check your connection and try again.'
      }
      if (action === 'google') {
        return 'Could not sign in with Google. Check your Firebase provider and authorized domains.'
      }
      return 'Could not sign in. Check your connection and try again.'
  }
}
