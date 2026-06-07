import '../../../styles/components/sidebar/team-member.css'

function TeamMember({ member, status, onToggle }) {
  const statusLabels = {
    active: { label: 'Online', color: '#10b981' },
    meeting: { label: 'In riunione', color: '#f59e0b' },
    pause: { label: 'Pausa', color: '#9ca3af' }
  }

  const statusInfo = statusLabels[status]

  return (
    <div className="team-member" onClick={onToggle}>
      <div className="member-header">
        <div className="member-avatar" style={{ backgroundColor: member.color }}>
          {member.avatar}
        </div>
        <div className="member-info">
          <div className="member-name">{member.name}</div>
          <div className="member-role">{member.role}</div>
        </div>
        <div className="member-status-dot" style={{ backgroundColor: statusInfo.color }}></div>
      </div>
      <div className="member-status-label">{statusInfo.label} (click)</div>
    </div>
  )
}

export default TeamMember
