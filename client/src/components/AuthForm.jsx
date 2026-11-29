import { useState } from 'react'
import { api, setToken } from '../api'

export default function AuthForm({ onDone }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      if (mode === 'signup') {
        await api('/api/auth/signup', { method: 'POST', body: form })
      }
      const data = await api('/api/auth/login', {
        method: 'POST',
        body: { email: form.email, password: form.password },
      })
      setToken(data.token)
      onDone(data.user)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const isSignup = mode === 'signup'

  return (
    <form className="auth" onSubmit={submit}>
      <h2>{isSignup ? 'Create your account' : 'Welcome back'}</h2>

      {isSignup && (
        <label>
          Name
          <input value={form.name} onChange={update('name')} autoComplete="name" required />
        </label>
      )}
      <label>
        Email
        <input type="email" value={form.email} onChange={update('email')} autoComplete="email" required />
      </label>
      <label>
        Password
        <input
          type="password"
          value={form.password}
          onChange={update('password')}
          autoComplete={isSignup ? 'new-password' : 'current-password'}
          required
        />
      </label>

      {error && <p className="form-error" role="alert">{error}</p>}

      <button className="btn-add" type="submit" disabled={busy}>
        {busy ? 'Please wait...' : isSignup ? 'Sign up' : 'Log in'}
      </button>

      <p className="switch">
        {isSignup ? 'Already have an account? ' : 'New to Shopkart? '}
        <button type="button" className="link" onClick={() => { setMode(isSignup ? 'login' : 'signup'); setError('') }}>
          {isSignup ? 'Log in' : 'Create an account'}
        </button>
      </p>
    </form>
  )
}