import { useMemo, useState } from 'react'
import ChoreCard from '../components/chores/ChoreCard'
import FairnessWidget from '../components/dashboard/FairnessWidget'
import { useHousehold } from '../context/HouseholdContext'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function Chores() {
  const { chores, members, addChore, activeMember } = useHousehold()
  const [form, setForm] = useState({
    title: '',
    assignedTo: 'm1',
    dueDay: 'Monday',
    dueDate: '2026-04-27',
    priority: 'Medium',
    difficulty: 'Medium',
    points: 15,
  })

  const grouped = useMemo(
    () =>
      days.map((day) => ({
        day,
        chores: chores.filter((chore) => chore.dueDay === day),
      })),
    [chores],
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim()) return
    addChore(form)
    setForm({ ...form, title: '' })
  }

  return (
    <div className="page">
      <header className="page-hero">
        <div>
          <span className="eyebrow">Chore board</span>
          <h1>Weekly work without the group-chat mess</h1>
          <p>{activeMember.name} has {activeMember.notItPassesLeft} Not It passes left this week.</p>
        </div>
      </header>

      <div className="split-layout">
        <form className="panel form-panel" onSubmit={handleSubmit}>
          <div className="section-heading">
            <span>Create chore</span>
            <h2>Add household work</h2>
          </div>
          <label>
            Chore title
            <input
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder="Refill water bottles"
            />
          </label>
          <div className="form-grid">
            <label>
              Assign to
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
            <label>
              Day
              <select
                value={form.dueDay}
                onChange={(event) => setForm({ ...form, dueDay: event.target.value })}
              >
                {days.map((day) => (
                  <option key={day}>{day}</option>
                ))}
              </select>
            </label>
            <label>
              Priority
              <select
                value={form.priority}
                onChange={(event) => setForm({ ...form, priority: event.target.value })}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
            <label>
              Points
              <input
                type="number"
                value={form.points}
                onChange={(event) => setForm({ ...form, points: event.target.value })}
              />
            </label>
          </div>
          <button type="submit">Add chore</button>
        </form>

        <FairnessWidget />
      </div>

      <section className="week-grid">
        {grouped.map(({ day, chores: dayChores }) => (
          <div className="day-column" key={day}>
            <h2>{day}</h2>
            {dayChores.length ? (
              dayChores.map((chore) => <ChoreCard key={chore.id} chore={chore} />)
            ) : (
              <p className="empty-note">Suspiciously peaceful.</p>
            )}
          </div>
        ))}
      </section>
    </div>
  )
}
