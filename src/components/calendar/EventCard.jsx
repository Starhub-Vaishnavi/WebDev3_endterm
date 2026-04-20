import { CalendarClock } from 'lucide-react'
import { format } from 'date-fns'
import { useHousehold } from '../../context/HouseholdContext'
import { getMemberName } from '../../utils/fairness'

export default function EventCard({ event }) {
  const { members } = useHousehold()

  return (
    <article className="feature-card event-card">
      <div className="card-topline">
        <span className="pill sunny">{event.category}</span>
        <span>{event.repeat}</span>
      </div>
      <h3>{event.title}</h3>
      <p>
        <CalendarClock size={15} />
        {format(new Date(`${event.date}T${event.time}`), 'EEE, MMM d')} at {event.time}
      </p>
      <p>Owner: {getMemberName(members, event.assignedTo)}</p>
    </article>
  )
}
