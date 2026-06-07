import TeamMember from './TeamMember'
import '../../../styles/components/sidebar/team-status.css'

function TeamStatus({ teamStatus, toggleStatus }) {
  const teamMembers = [
    { id: 'nuno', name: 'Nuno', role: 'CEO', avatar: 'N', color: '#fef3c7', statusKey: 'nuno' },
    { id: 'liliana', name: 'Liliana', role: 'Copy & Sales', avatar: 'L', color: '#d1fae5', statusKey: 'liliana' },
    { id: 'mariana', name: 'Mariana', role: 'Traffic Manager', avatar: 'M', color: '#cffafe', statusKey: 'mariana' },
    { id: 'tiago', name: 'Tiago', role: 'Analyst', avatar: 'T', color: '#e9d5ff', statusKey: 'tiago' }
  ]

  return (
    <div className="team-status">
      <h3 className="team-status-title">Team status</h3>
      <div className="team-members-list">
        {teamMembers.map(member => (
          <TeamMember
            key={member.id}
            member={member}
            status={teamStatus[member.statusKey]}
            onToggle={() => toggleStatus(member.statusKey)}
          />
        ))}
      </div>
    </div>
  )
}

export default TeamStatus
