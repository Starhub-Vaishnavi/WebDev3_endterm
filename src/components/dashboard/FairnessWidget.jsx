import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { useMemo } from 'react'
import { useHousehold } from '../../context/HouseholdContext'
import { buildFairnessData, getFairnessLabel, getHouseholdBalanceScore } from '../../utils/fairness'

const colors = ['#78c6a3', '#f2a7b5', '#e6cf72', '#8ecae6']

export default function FairnessWidget() {
  const { chores, members } = useHousehold()
  const fairnessData = useMemo(() => buildFairnessData(chores, members), [chores, members])
  const score = useMemo(() => getHouseholdBalanceScore(fairnessData), [fairnessData])

  return (
    <section className="panel fairness-widget">
      <div className="section-heading">
        <span>Chore fairness</span>
        <h2>{score}% balanced</h2>
        <p>{getFairnessLabel(score)}</p>
      </div>

      <div className="fairness-grid">
        <div className="chart-box" aria-label="Fairness chart">
          <ResponsiveContainer width="100%" height={210}>
            <PieChart>
              <Pie
                data={fairnessData}
                dataKey="points"
                nameKey="name"
                innerRadius={58}
                outerRadius={86}
                paddingAngle={5}
              >
                {fairnessData.map((entry, index) => (
                  <Cell key={entry.id} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="chart-center">
            <strong>{score}</strong>
            <span>score</span>
          </div>
        </div>

        <div className="fairness-list">
          {fairnessData.map((member, index) => (
            <div className="fairness-row" key={member.id}>
              <i style={{ background: colors[index % colors.length] }} />
              <span>{member.name}</span>
              <strong>{member.points} pts</strong>
              <em>{member.percentage}%</em>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
