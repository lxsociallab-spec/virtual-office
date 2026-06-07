import MetricsGrid from '../dashboard/MetricsGrid'
import Charts from '../dashboard/Charts'
import ActivityFeed from '../dashboard/ActivityFeed'
import '../../styles/components/tabs/dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard-tab">
      <MetricsGrid />
      <Charts />
      <ActivityFeed />
    </div>
  )
}

export default Dashboard
