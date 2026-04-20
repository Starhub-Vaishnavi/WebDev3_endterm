import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { ArrowRight, Home, LockKeyhole } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { isFirebaseConfigured } from '../services/firebase'

export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const [form, setForm] = useState({ name: 'Vaishnavi', email: 'vaishnavi@cribos.app' })

  if (isAuthenticated) return <Navigate to="/" replace />

  const handleSubmit = (event) => {
    event.preventDefault()
    login(form)
  }

  return (
    <main className="login-page">
      <section className="login-copy">
        <span className="eyebrow">Roommate chaos, but make it iconic</span>
        <h1>CribOS</h1>
        <p>
          A blacked-out household dashboard for chores, snack crimes, budgets, reminders, and
          weekly roomie drama.
        </p>
        <div className="login-badges">
          <span>Not It passes</span>
          <span>Fairness score</span>
          <span>Snack Vault</span>
        </div>
      </section>

      <section className="login-card">
        <img
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80"
          alt="A cozy shared apartment living room"
        />
        <form onSubmit={handleSubmit}>
          <div className="form-title">
            <Home size={20} />
            <div>
              <h2>Enter Crib 302</h2>
              <p>{isFirebaseConfigured ? 'Firebase ready' : 'Demo mode with local persistence'}</p>
            </div>
          </div>
          <label>
            Name
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </label>
          <button type="submit">
            <LockKeyhole size={18} />
            Open dashboard
            <ArrowRight size={18} />
          </button>
        </form>
      </section>
    </main>
  )
}
