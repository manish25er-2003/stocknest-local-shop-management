import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getAuthErrorMessage } from '../auth/authErrors.js'
import { getFirebaseAuth } from '../firebase/client.js'
import useGoogleSignIn from '../hooks/useGoogleSignIn.js'
import './LoginPage.css'

function LoginPage({ authError, firebaseSetupError }) {
  const {
    error: googleError,
    isSigningIn: isGoogleSigningIn,
    signInWithGoogle,
  } = useGoogleSignIn()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [pendingAction, setPendingAction] = useState(null)
  const [formError, setFormError] = useState('')
  const isBusy = pendingAction !== null || isGoogleSigningIn

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    setPendingAction('sign-in')

    try {
      const { auth } = await getFirebaseAuth()
      const {
        browserLocalPersistence,
        browserSessionPersistence,
        setPersistence,
        signInWithEmailAndPassword,
      } = await import('firebase/auth')

      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence,
      )
      await signInWithEmailAndPassword(auth, email.trim(), password)
    } catch (error) {
      console.error('StockNest sign-in failed.', error)
      setFormError(getAuthErrorMessage(error, 'sign-in'))
    } finally {
      setPendingAction(null)
    }
  }

  async function handleGoogleSignIn() {
    setFormError('')
    setPendingAction('google')
    await signInWithGoogle(rememberMe)
    setPendingAction(null)
  }

  const initializationMessage = authError
    ? firebaseSetupError
      ? 'Sign-in is unavailable until Firebase is configured.'
      : 'Could not initialize sign-in. Check your Firebase setup and connection.'
    : ''

  return (
    <main className="login-page">
      <div aria-hidden="true" className="login-backdrop-shape login-backdrop-shop" />
      <div aria-hidden="true" className="login-backdrop-shape login-backdrop-glow" />

      <section aria-labelledby="login-title" className="login-card">
        <header className="login-brand">
          <img
            alt=""
            className="login-logo"
            height="76"
            src="/stocknest-logo.png"
            width="76"
          />
          <h1>Stock<span>Nest</span></h1>
          <div className="login-brand-subtitle">
            <i aria-hidden="true" />
            <p>Local Stock Shop Management</p>
            <i aria-hidden="true" />
          </div>
          <span aria-hidden="true" className="login-gold-swoosh" />
        </header>

        <div className="login-heading">
          <h2 id="login-title">Welcome back!</h2>
          <p>Sign in to manage your shop smarter.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-field">
            <span className="visually-hidden">Email address</span>
            <Mail aria-hidden="true" size={20} />
            <input
              autoComplete="username"
              autoCapitalize="none"
              disabled={isBusy}
              id="login-email"
              name="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email address"
              required
              type="email"
              value={email}
            />
          </label>

          <label className="login-field">
            <span className="visually-hidden">Password</span>
            <LockKeyhole aria-hidden="true" size={20} />
            <input
              autoComplete="current-password"
              disabled={isBusy}
              id="login-password"
              name="password"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              required
              type={showPassword ? 'text' : 'password'}
              value={password}
            />
            <button
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="login-password-toggle"
              disabled={isBusy}
              onClick={() => setShowPassword((isVisible) => !isVisible)}
              type="button"
            >
              {showPassword
                ? <EyeOff aria-hidden="true" size={20} />
                : <Eye aria-hidden="true" size={20} />}
            </button>
          </label>

          <div className="login-options">
            <label className="login-remember">
              <input
                checked={rememberMe}
                disabled={isBusy}
                onChange={(event) => setRememberMe(event.target.checked)}
                type="checkbox"
              />
              <span>Remember me</span>
            </label>
            <Link
              className="login-text-button"
              to="/forgot-password"
            >
              Forgot password?
            </Link>
          </div>

          {(formError || googleError || initializationMessage) && (
            <p className="login-feedback login-error" role="alert">
              {formError || googleError || initializationMessage}
            </p>
          )}

          <button className="login-submit" disabled={isBusy} type="submit">
            {isBusy ? (
              <>
                <LoaderCircle aria-hidden="true" className="login-spinner" size={19} />
                {pendingAction === 'reset' ? 'Sending email…' : 'Signing in…'}
              </>
            ) : (
              <>
                Sign In <ArrowRight aria-hidden="true" size={21} />
              </>
            )}
          </button>
        </form>

        <div aria-hidden="true" className="login-divider"><span>or continue with</span></div>
        <button
          className="google-sign-in"
          disabled={isBusy}
          onClick={handleGoogleSignIn}
          type="button"
        >
          {isGoogleSigningIn
            ? <LoaderCircle aria-hidden="true" className="login-spinner" size={19} />
            : (
              <svg aria-hidden="true" viewBox="0 0 48 48">
                <path d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.5 9.5 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z" fill="#4285F4" />
                <path d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.5H5.8v5.2A20 20 0 0 0 24 44Z" fill="#34A853" />
                <path d="M12.6 27.5a12 12 0 0 1 0-7V15.3H5.8a20 20 0 0 0 0 17.4l6.8-5.2Z" fill="#FBBC05" />
                <path d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8A19.4 19.4 0 0 0 24 4 20 20 0 0 0 5.8 15.3l6.8 5.2C14.2 15.6 18.7 12 24 12Z" fill="#EA4335" />
              </svg>
            )}
          {isGoogleSigningIn ? 'Connecting to Google…' : 'Continue with Google'}
        </button>

        <footer className="login-footer">
          <ShieldCheck aria-hidden="true" size={16} />
          <span>Your shop data is protected with secure sign-in.</span>
        </footer>
        <p className="login-register-link">
          New to StockNest? <Link to="/register">Create an account</Link>
        </p>
      </section>
    </main>
  )
}

export default LoginPage
