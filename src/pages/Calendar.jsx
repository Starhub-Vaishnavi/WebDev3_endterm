import { useMemo, useState } from 'react'
import EventCard from '../components/calendar/EventCard'
import { useHousehold } from '../context/HouseholdContext'

export default function Calendar() {
  const { events, members, addEvent } = useHousehold()
  const [form, setForm] = useState({
    title: '',
    date: '2026-04-28',
    time: '18:00',
    category: 'Reminder',
    assignedTo: 'm1',
    repeat: 'None',
  })

  const sortedEvents = useMemo(
    () => [...events].sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`)),
    [events],
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim()) return
    addEvent(form)
    setForm({ ...form, title: '' })
  }

  return (
    <div className="page">
      <header className="page-hero calendar-hero">
        <div>
          <span className="eyebrow">Household calendar</span>
          <h1>Bills, guests, cleaning days, and tiny disasters</h1>
          <p>Keep recurring responsibilities visible before they become group-chat emergencies.</p>
        </div>
      </header>

      <div className="split-layout">
        <form className="panel form-panel" onSubmit={handleSubmit}>
          <div className="section-heading">
            <span>Add event</span>
            <h2>Schedule the house</h2>
          </div>
          <label>
            Event title
            <input
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder="Water can delivery"
            />
          </label>
          <div className="form-grid">
            <label>
              Date
              <input
                type="date"
                value={form.date}
                onChange={(event) => setForm({ ...form, date: event.target.value })}
              />
            </label>
            <label>
              Time
              <input
                type="time"
                value={form.time}
                onChange={(event) => setForm({ ...form, time: event.target.value })}
              />
            </label>
            <label>
              Category
              <select
                value={form.category}
                onChange={(event) => setForm({ ...form, category: event.target.value })}
              >
                <option>Reminder</option>
                <option>Bill</option>
                <option>Chore</option>
                <option>Guest</option>
                <option>Maintenance</option>
                <option>Grocery</option>
              </select>
            </label>
            <label>
              Owner
              <select
                value={form.assignedTo}
                onChange={(event) => setForm({ ...form, assignedTo: event.target.value })}
              >
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button type="submit">Add event</button>
        </form>

        <section className="panel mini-calendar">
          <div className="section-heading">
            <span>This month</span>
            <h2>April 2026</h2>
          </div>
          <div className="calendar-dots">
            {Array.from({ length: 30 }, (_, index) => index + 1).map((day) => {
              const date = `2026-04-${String(day).padStart(2, '0')}`
              const hasEvent = events.some((event) => event.date === date)
              return <span className={hasEvent ? 'has-event' : ''} key={day}>{day}</span>
            })}
          </div>
        </section>
      </div>

      <section className="card-grid">
        {sortedEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </section>
    </div>
  )
}
