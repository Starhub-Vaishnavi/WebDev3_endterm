import { useMemo } from 'react'
import { useHousehold } from '../context/HouseholdContext'
import { buildFairnessData } from '../utils/fairness'

export default function Members() {
  const { members, chores } = useHousehold()
  const fairness = useMemo(() => buildFairnessData(chores, members), [chores, members])

  return (
    <div className="page">
      <header className="page-hero">
        <div>
          <span className="eyebrow">Roomies</span>
          <h1>The household roster</h1>
          <p>Roles, Not It passes, points, and domestic reputation in one place.</p>
        </div>
      </header>

      <section className="card-grid">
        {members.map((member) => {
          const score = fairness.find((item) => item.id === member.id)
          return (
            <article className="member-card" key={member.id}>
              <div className="avatar">{member.avatar}</div>
              <h2>{member.name}</h2>
              <p>{member.role}</p>
              <div className="member-stats">
                <span>
                  <strong>{member.notItPassesLeft}</strong>
                  Not It passes
                </span>
                <span>
                  <strong>{score?.points ?? 0}</strong>
                  chore points
                </span>
              </div>
            </article>
          )
        })}
      </section>
    </div>
  )
}
