import { useMemo } from 'react'
import { useHousehold } from '../../context/HouseholdContext'
import { formatCurrency } from '../../utils/fairness'

export default function BudgetSummary() {
  const { household, expenses } = useHousehold()
  const spent = useMemo(
    () => expenses.reduce((total, expense) => total + Number(expense.amount), 0),
    [expenses],
  )
  const remaining = household.monthlyBudget - spent
  const percentage = Math.min(100, Math.round((spent / household.monthlyBudget) * 100))

  return (
    <section className="panel budget-summary">
      <div className="section-heading">
        <span>April budget</span>
        <h2>{formatCurrency(remaining)} left</h2>
        <p>{formatCurrency(spent)} spent from {formatCurrency(household.monthlyBudget)}</p>
      </div>
      <div className="budget-meter">
        <span style={{ width: `${percentage}%` }} />
      </div>
      <div className="budget-row">
        <strong>{percentage}% used</strong>
        <em>{remaining < 0 ? 'Budget panic mode' : 'Still breathing'}</em>
      </div>
    </section>
  )
}
