import '../../../styles/components/sidebar/upcoming-events.css'

function UpcomingEvents() {
  const events = [
    { title: 'Team sync', time: 'Today 16:00' },
    { title: 'Campaign review', time: 'Tomorrow 10:00' }
  ]

  return (
    <div className="upcoming-events">
      <h3 className="events-title">Upcoming events</h3>
      <div className="events-list">
        {events.map((event, idx) => (
          <div key={idx} className="event-card">
            <div className="event-title">{event.title}</div>
            <div className="event-time">{event.time}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default UpcomingEvents
