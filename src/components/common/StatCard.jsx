export default function StatCard({ eyebrow, value, label, tone = 'mint' }) {
  return (
    <article className={`stat-card ${tone}`}>
      <span>{eyebrow}</span>
      <strong>{value}</strong>
      <p>{label}</p>
    </article>
  )
}
