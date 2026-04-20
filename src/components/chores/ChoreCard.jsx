import { Check, Repeat2, ShieldX } from 'lucide-react'
import { useHousehold } from '../../context/HouseholdContext'
import { getMemberName } from '../../utils/fairness'

export default function ChoreCard({ chore }) {
  const { activeMember, activeMemberId, members, updateChoreStatus, requestNotIt, acceptSwap } =
    useHousehold()
  const assignee = getMemberName(members, chore.assignedTo)
  const notItUser = getMemberName(members, chore.notItUsedBy)
  const isAssignedToActiveMember = chore.assignedTo === activeMemberId
  const canRequestNotIt =
    isAssignedToActiveMember &&
    chore.status !== 'done' &&
    chore.notItStatus !== 'requested' &&
    activeMember?.notItPassesLeft > 0
  const canAcceptSwap = chore.notItStatus === 'requested' && chore.notItUsedBy !== activeMemberId

  return (
    <article className={`feature-card chore-card ${chore.status}`}>
      <div className="card-topline">
        <span className={`pill ${chore.priority.toLowerCase()}`}>{chore.priority}</span>
        <span>{chore.points} pts · {chore.difficulty}</span>
      </div>
      <h3>{chore.title}</h3>
      <p>{chore.dueDay} · assigned to {assignee}</p>

      {chore.notItStatus === 'requested' && (
        <div className="alert-strip">
          <ShieldX size={16} />
          {notItUser} used Not It. Swap request is live.
        </div>
      )}

      <div className="card-actions">
        <button
          className="secondary-button"
          disabled={!isAssignedToActiveMember || chore.status === 'done'}
          onClick={() => updateChoreStatus(chore.id, 'done')}
          title={!isAssignedToActiveMember ? `Switch to ${assignee} to mark this done` : undefined}
        >
          <Check size={16} />
          Done
        </button>
        <button
          className="secondary-button"
          disabled={!canRequestNotIt}
          onClick={() => requestNotIt(chore.id)}
          title={
            !isAssignedToActiveMember
              ? `Only ${assignee} can use Not It here`
              : activeMember?.notItPassesLeft <= 0
                ? 'No Not It passes left'
                : undefined
          }
        >
          <ShieldX size={16} />
          Not It
        </button>
        {chore.notItStatus === 'requested' && (
          <button disabled={!canAcceptSwap} onClick={() => acceptSwap(chore.id)}>
            <Repeat2 size={16} />
            Accept swap
          </button>
        )}
      </div>
    </article>
  )
}
