import TeamStatus from './sidebar/TeamStatus'
import UpcomingEvents from './sidebar/UpcomingEvents'
import '../styles/components/sidebar.css'

function Sidebar({ teamStatus, toggleStatus }) {
  return (
    <aside className="sidebar">
      <TeamStatus teamStatus={teamStatus} toggleStatus={toggleStatus} />
      <UpcomingEvents />
    </aside>
  )
}

export default Sidebar
