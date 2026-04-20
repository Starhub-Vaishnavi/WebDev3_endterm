import { Search, ShieldAlert } from 'lucide-react'
import { useHousehold } from '../../context/HouseholdContext'
import { getMemberName } from '../../utils/fairness'

export default function SnackCard({ snack }) {
  const { members, reportSnack } = useHousehold()

  return (
    <article className="feature-card snack-card">
      <div className="card-topline">
        <span className="pill coral">{snack.visibility}</span>
        <span>{snack.quantity} left</span>
      </div>
      <h3>{snack.name}</h3>
      <p>Owner: {getMemberName(members, snack.ownerId)}</p>
      <div className="alert-strip">
        <ShieldAlert size={16} />
        {snack.status} · last touched by {getMemberName(members, snack.lastTakenBy)}
      </div>
      <button onClick={() => reportSnack(snack.id)}>
        <Search size={16} />
        Report missing
      </button>
    </article>
  )
}
