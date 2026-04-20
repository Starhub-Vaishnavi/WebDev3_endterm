import { CalendarDays, Coins, ShieldX, ShoppingBasket } from 'lucide-react'
import { useMemo } from 'react'
import FairnessWidget from '../components/dashboard/FairnessWidget'
import StatCard from '../components/common/StatCard'
import { useHousehold } from '../context/HouseholdContext'
import { formatCurrency, getMemberName } from '../utils/fairness'

export default function Dashboard() {
  const { household, chores, groceries, snacks, expenses, events, members, updateMood } =
    useHousehold()
  const pendingChores = chores.filter((chore) => chore.status !== 'done')
  const snackAlerts = snacks.filter((snack) => snack.status !== 'Safe')
  const pendingExpenses = expenses.filter((expense) => expense.status !== 'settled')
  const spent = useMemo(
    () => expenses.reduce((total, expense) => total + Number(expense.amount), 0),
    [expenses],
  )

  return (
    <div className="page">
      <header className="page-hero dashboard-hero">
        <div>
          <span className="eyebrow">Today in {household.name}</span>
          <h1>{household.mood}</h1>
          <p>
            {pendingChores.length} chores pending, {snackAlerts.length} snack alerts, rent energy
            approaching.
          </p>
        </div>
        <div className="mood-picker">
          {['Peaceful', 'Mildly chaotic', 'Guests coming', 'Budget panic'].map((mood) => (
            <button
              className={household.mood === mood ? 'active' : ''}
              key={mood}
              onClick={() => updateMood(mood)}
            >
              {mood}
            </button>
          ))}
        </div>
      </header>

      <section className="stats-grid">
        <StatCard eyebrow="Chores" value={pendingChores.length} label="still judging everyone" />
        <StatCard
          eyebrow="Groceries"
          value={groceries.filter((item) => !item.purchased).length}
          label="items left to buy"
          tone="sunny"
        />
        <StatCard
          eyebrow="Budget"
          value={formatCurrency(household.monthlyBudget - spent)}
          label="remaining this month"
          tone="coral"
        />
        <StatCard
          eyebrow="Calendar"
          value={events.length}
          label="upcoming household moments"
          tone="sky"
        />
      </section>

      <div className="dashboard-grid">
        <FairnessWidget />

        <section className="panel">
          <div className="section-heading">
            <span>Live chaos feed</span>
            <h2>Needs attention</h2>
          </div>
          <div className="feed-list">
            {pendingChores.slice(0, 3).map((chore) => (
              <div className="feed-item" key={chore.id}>
                <ShieldX size={17} />
                <span>{chore.title}</span>
                <strong>{getMemberName(members, chore.assignedTo)}</strong>
              </div>
            ))}
            {snackAlerts.map((snack) => (
              <div className="feed-item" key={snack.id}>
                <ShoppingBasket size={17} />
                <span>{snack.name}</span>
                <strong>{snack.status}</strong>
              </div>
            ))}
            {pendingExpenses.map((expense) => (
              <div className="feed-item" key={expense.id}>
                <Coins size={17} />
                <span>{expense.title}</span>
                <strong>{formatCurrency(expense.amount)}</strong>
              </div>
            ))}
            {events.slice(0, 2).map((event) => (
              <div className="feed-item" key={event.id}>
                <CalendarDays size={17} />
                <span>{event.title}</span>
                <strong>{event.date}</strong>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
