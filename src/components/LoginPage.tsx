import { useState } from 'react'
import InstagramLogo from './InstagramLogo'
import './LoginPage.css'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // UI only - no auth logic
  }

  return (
    <div className="login-page">
      <main className="login-main">
        <div className="login-card">
          {/* Instagram Logo */}
          <div className="login-logo">
            <InstagramLogo />
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="login-input"
              placeholder="Phone number, username or email address"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              aria-label="Username or email"
              autoComplete="username"
            />
            <input
              type="password"
              className="login-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-label="Password"
              autoComplete="current-password"
            />
            <button type="submit" className="login-button">
              Log in
            </button>
          </form>

          <div className="login-divider">
            <span className="divider-line" />
            <span className="divider-text">OR</span>
            <span className="divider-line" />
          </div>

          <a href="#" className="facebook-login" aria-label="Log in with Facebook">
            <FacebookIcon />
            Log in with Facebook
          </a>

          <a href="#" className="forgot-password">
            Forgotten your password?
          </a>
        </div>

        <div className="signup-card">
          <p className="signup-text">
            Don&apos;t have an account?{' '}
            <a href="#" className="signup-link">
              Sign up
            </a>
          </p>
        </div>
      </main>

      <footer className="login-footer">
        <p>Get the app.</p>
        <div className="app-badges">
          <a href="#" className="app-badge app-badge-google" aria-label="Get it on Google Play">
            <GooglePlayIcon />
            <span>GET IT ON<br />Google Play</span>
          </a>
          <a href="#" className="app-badge app-badge-microsoft" aria-label="Get it from Microsoft">
            <MicrosoftIcon />
            <span>Get it from<br />Microsoft</span>
          </a>
        </div>
      </footer>
    </div>
  )
}

function FacebookIcon() {
  return (
    <svg
      className="facebook-icon"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function GooglePlayIcon() {
  return (
    <svg className="store-icon" viewBox="0 0 24 24" aria-hidden>
      <path fill="#fff" d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.302 2.302-8.636-8.634z" />
    </svg>
  )
}

function MicrosoftIcon() {
  return (
    <svg className="store-icon" viewBox="0 0 24 24" aria-hidden>
      <path fill="#f25022" d="M1 1h10v10H1z" />
      <path fill="#00a4ef" d="M13 1h10v10H13z" />
      <path fill="#7fba00" d="M1 13h10v10H1z" />
      <path fill="#ffb900" d="M13 13h10v10H13z" />
    </svg>
  )
}
