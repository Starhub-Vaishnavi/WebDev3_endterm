import { useMemo, useState } from 'react'
import BudgetSummary from '../components/budget/BudgetSummary'
import { useHousehold } from '../context/HouseholdContext'
import { formatCurrency, getMemberName } from '../utils/fairness'

export default function Budget() {
  const { expenses, members, addExpense, toggleExpenseStatus } = useHousehold()
  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: 'Groceries',
    paidBy: 'm1',
    date: '2026-04-20',
  })

  const categoryTotals = useMemo(() => {
    return expenses.reduce((totals, expense) => {
      totals[expense.category] = (totals[expense.category] || 0) + Number(expense.amount)
      return totals
    }, {})
  }, [expenses])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim() || !form.amount) return
    addExpense(form)
    setForm({ ...form, title: '', amount: '' })
  }

  return (
    <div className="page">
      <header className="page-hero">
        <div>
          <span className="eyebrow">Budget manager</span>
          <h1>Track spending before the wallet starts crying</h1>
          <p>Split rent, groceries, Wi-Fi, subscriptions, cleaning supplies, and repairs.</p>
        </div>
      </header>

      <div className="split-layout">
        <form className="panel form-panel" onSubmit={handleSubmit}>
          <div className="section-heading">
            <span>Add expense</span>
            <h2>Who paid?</h2>
          </div>
          <label>
            Title
            <input
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder="Electricity bill"
            />
          </label>
          <div className="form-grid">
            <label>
              Amount
              <input
                type="number"
                value={form.amount}
                onChange={(event) => setForm({ ...form, amount: event.target.value })}
                placeholder="1200"
              />
            </label>
            <label>
              Category
              <select
                value={form.category}
                onChange={(event) => setForm({ ...form, category: event.target.value })}
              >
                <option>Groceries</option>
                <option>Rent</option>
                <option>Electricity</option>
                <option>Wi-Fi</option>
                <option>Cleaning</option>
                <option>Snacks</option>
                <option>Repairs</option>
              </select>
            </label>
            <label>
              Paid by
              <select
                value={form.paidBy}
                onChange={(event) => setForm({ ...form, paidBy: event.target.value })}
              >
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button type="submit">Add expense</button>
        </form>

        <BudgetSummary />
      </div>

      <div className="budget-layout">
        <section className="panel">
          <div className="section-heading">
            <span>Split list</span>
            <h2>Household expenses</h2>
          </div>
          <div className="expense-list">
            {expenses.map((expense) => (
              <button
                className="expense-row"
                key={expense.id}
                onClick={() => toggleExpenseStatus(expense.id)}
              >
                <span>
                  <strong>{expense.title}</strong>
                  <em>
                    {expense.category} · paid by {getMemberName(members, expense.paidBy)}
                  </em>
                </span>
                <span>
                  <strong>{formatCurrency(expense.amount)}</strong>
                  <em>{expense.status}</em>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="section-heading">
            <span>Category breakdown</span>
            <h2>Where money went</h2>
          </div>
          <div className="category-list">
            {Object.entries(categoryTotals).map(([category, amount]) => (
              <div className="category-row" key={category}>
                <span>{category}</span>
                <strong>{formatCurrency(amount)}</strong>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
