import { useState } from 'react'
import SnackCard from '../components/snacks/SnackCard'
import { useHousehold } from '../context/HouseholdContext'
import { getMemberName } from '../utils/fairness'

export default function Snacks() {
  const { snacks, members, snackLogs, addSnack } = useHousehold()
  const [form, setForm] = useState({
    name: '',
    ownerId: 'm1',
    visibility: 'Shared',
    quantity: 1,
    lastTakenBy: 'shared',
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim()) return
    addSnack(form)
    setForm({ ...form, name: '', quantity: 1 })
  }

  return (
    <div className="page">
      <header className="page-hero snack-hero">
        <div>
          <span className="eyebrow">Snack thief tracker</span>
          <h1>Personal snacks now have legal protection</h1>
          <p>Track shared food, personal treats, missing items, and the household crime log.</p>
        </div>
      </header>

      <div className="split-layout">
        <form className="panel form-panel" onSubmit={handleSubmit}>
          <div className="section-heading">
            <span>Snack Vault</span>
            <h2>Add snack evidence</h2>
          </div>
          <label>
            Snack name
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Peri peri chips"
            />
          </label>
          <div className="form-grid">
            <label>
              Owner
              <select
                value={form.ownerId}
                onChange={(event) => setForm({ ...form, ownerId: event.target.value })}
              >
                <option value="shared">Shared</option>
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Rule
              <select
                value={form.visibility}
                onChange={(event) => setForm({ ...form, visibility: event.target.value })}
              >
                <option>Shared</option>
                <option>Personal</option>
                <option>Do Not Touch</option>
                <option>Emergency Only</option>
              </select>
            </label>
            <label>
              Quantity
              <input
                type="number"
                value={form.quantity}
                onChange={(event) => setForm({ ...form, quantity: event.target.value })}
              />
            </label>
          </div>
          <button type="submit">Add to vault</button>
        </form>

        <section className="panel">
          <div className="section-heading">
            <span>Snack crime log</span>
            <h2>Latest incidents</h2>
          </div>
          <div className="timeline">
            {snackLogs.map((log) => (
              <div className="timeline-item" key={log.id}>
                <strong>{getMemberName(members, log.userId)}</strong>
                <p>{log.message}</p>
                <span>{log.createdAt}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="card-grid">
        {snacks.map((snack) => (
          <SnackCard key={snack.id} snack={snack} />
        ))}
      </section>
    </div>
  )
}
