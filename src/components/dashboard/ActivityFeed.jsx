import '../../styles/components/dashboard/activity-feed.css'

function ActivityFeed() {
  const activities = [
    { time: '14:32', user: 'Mariana', action: 'Launched new campaign on Meta', icon: '🚀' },
    { time: '14:15', user: 'Liliana', action: 'Completed product descriptions', icon: '✓' },
    { time: '13:58', user: 'Tiago', action: 'Updated analytics dashboard', icon: '📊' },
    { time: '13:42', user: 'Nuno', action: 'Approved Q2 strategy plan', icon: '✓' }
  ]

  return (
    <div className="activity-feed">
      <h3 className="activity-title">Activity feed</h3>
      <div className="activity-list">
        {activities.map((item, idx) => (
          <div key={idx} className="activity-item">
            <div className="activity-icon">{item.icon}</div>
            <div className="activity-content">
              <div className="activity-text">
                <span className="activity-user">{item.user}</span> {item.action}
              </div>
              <div className="activity-time">{item.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ActivityFeed
