import '../../../styles/components/okr/okr-card.css'

function OKRCard({ okr }) {
  return (
    <div className="okr-card">
      <div className="okr-header">
        <div className="okr-goal-section">
          <h3 className="okr-goal">{okr.goal}</h3>
          <div className="okr-meta">
            <span>Owner: {okr.owner}</span>
            <span>Deadline: {okr.deadline}</span>
          </div>
        </div>
        <div className={`okr-priority ${okr.priority}`}>
          {okr.priority === 'high' ? 'HIGH' : 'MEDIUM'}
        </div>
      </div>
      <div className="okr-progress">
        <div className="okr-progress-header">
          <span>Progress</span>
          <span className="okr-progress-value">{okr.progress}%</span>
        </div>
        <div className="okr-progress-bar">
          <div className="okr-progress-fill" style={{ width: `${okr.progress}%`, backgroundColor: okr.priority === 'high' ? '#10b981' : '#3b82f6' }}></div>
        </div>
      </div>
    </div>
  )
}

export default OKRCard
