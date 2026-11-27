import { useState } from 'react'
import { ArrowLeft, LoaderCircle, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getAuthErrorMessage } from '../auth/authErrors.js'
import { getFirebaseAuth } from '../firebase/client.js'

function ForgotPasswordPage({ authError, firebaseSetupError }) {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [notice, setNotice] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    setNotice('')
    setIsSubmitting(true)

    try {
      const { auth } = await getFirebaseAuth()
      const { sendPasswordResetEmail } = await import('firebase/auth')

      await sendPasswordResetEmail(auth, email.trim())
      setNotice('Password reset instructions have been sent. Check your inbox.')
    } catch (error) {
      console.error('StockNest password reset failed.', error)
      setFormError(getAuthErrorMessage(error, 'reset'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const initializationMessage = authError
    ? firebaseSetupError
      ? 'Password reset is unavailable until Firebase is configured.'
      : 'Could not initialize password reset. Check your Firebase setup and connection.'
    : ''

  return (
    <main className="login-page">
      <section aria-labelledby="reset-title" className="login-card">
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
          <h2 id="reset-title">Reset your password</h2>
          <p>We’ll email you a secure link to get back into your account.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-field">
            <span className="visually-hidden">Email address</span>
            <Mail aria-hidden="true" size={20} />
            <input
              autoComplete="email"
              autoCapitalize="none"
              disabled={isSubmitting}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email address"
              required
              type="email"
              value={email}
            />
          </label>
          {(formError || initializationMessage) && (
            <p className="login-feedback login-error" role="alert">
              {formError || initializationMessage}
            </p>
          )}
          {notice && <p className="login-feedback login-success" role="status">{notice}</p>}
          <button className="login-submit" disabled={isSubmitting} type="submit">
            {isSubmitting ? (
              <>
                <LoaderCircle aria-hidden="true" className="login-spinner" size={19} />
                Sending email…
              </>
            ) : (
              <>
                Send Reset Link <Mail aria-hidden="true" size={19} />
              </>
            )}
          </button>
        </form>

        <p className="login-register-link">
          <Link to="/login"><ArrowLeft aria-hidden="true" size={15} /> Back to sign in</Link>
        </p>
      </section>
    </main>
  )
}

export default ForgotPasswordPage
