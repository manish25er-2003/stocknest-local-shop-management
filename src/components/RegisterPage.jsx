import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getAuthErrorMessage } from '../auth/authErrors.js'
import { getFirebaseAuth } from '../firebase/client.js'
import useGoogleSignIn from '../hooks/useGoogleSignIn.js'

function RegisterPage({ authError, firebaseSetupError }) {
  const {
    error: googleError,
    isSigningIn: isGoogleSigningIn,
    signInWithGoogle,
  } = useGoogleSignIn()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const isBusy = isSubmitting || isGoogleSigningIn

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')

    if (password.length < 6) {
      setFormError('Choose a password with at least 6 characters.')
      return
    }

    if (password !== confirmPassword) {
      setFormError('The passwords do not match.')
      return
    }

    setIsSubmitting(true)

    try {
      const { auth } = await getFirebaseAuth()
      const { createUserWithEmailAndPassword } = await import('firebase/auth')

      await createUserWithEmailAndPassword(auth, email.trim(), password)
    } catch (error) {
      console.error('StockNest account registration failed.', error)
      setFormError(getAuthErrorMessage(error, 'register'))
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleGoogleSignIn() {
    setFormError('')
    await signInWithGoogle()
  }

  const initializationMessage = authError
    ? firebaseSetupError
      ? 'Account creation is unavailable until Firebase is configured.'
      : 'Could not initialize account creation. Check your Firebase setup and connection.'
    : ''

  return (
    <main className="login-page">
      <section aria-labelledby="register-title" className="login-card">
        <header className="login-brand">
          <img alt="" className="login-logo" height="76" src="/stocknest-logo.png" width="76" />
          <h1>Stock<span>Nest</span></h1>
          <div className="login-brand-subtitle">
            <i aria-hidden="true" />
            <p>Local Stock Shop Management</p>
            <i aria-hidden="true" />
          </div>
          <span aria-hidden="true" className="login-gold-swoosh" />
        </header>

        <div className="login-heading">
          <h2 id="register-title">Get started free</h2>
          <p>Create your StockNest account to continue.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-field">
            <span className="visually-hidden">Email address</span>
            <Mail aria-hidden="true" size={20} />
            <input
              autoComplete="email"
              autoCapitalize="none"
              disabled={isBusy}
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
              autoComplete="new-password"
              disabled={isBusy}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create password (6+ characters)"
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
          <label className="login-field">
            <span className="visually-hidden">Confirm password</span>
            <LockKeyhole aria-hidden="true" size={20} />
            <input
              autoComplete="new-password"
              disabled={isBusy}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Confirm password"
              required
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
            />
            <button
              aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              className="login-password-toggle"
              disabled={isBusy}
              onClick={() => setShowConfirmPassword((isVisible) => !isVisible)}
              type="button"
            >
              {showConfirmPassword
                ? <EyeOff aria-hidden="true" size={20} />
                : <Eye aria-hidden="true" size={20} />}
            </button>
          </label>

          {(formError || googleError || initializationMessage) && (
            <p className="login-feedback login-error" role="alert">
              {formError || googleError || initializationMessage}
            </p>
          )}

          <button className="login-submit" disabled={isBusy} type="submit">
            {isSubmitting ? (
              <>
                <LoaderCircle aria-hidden="true" className="login-spinner" size={19} />
                Creating account…
              </>
            ) : (
              <>
                Create Account <ArrowRight aria-hidden="true" size={21} />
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
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>
    </main>
  )
}

export default RegisterPage
