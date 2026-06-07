import { useState, useEffect } from 'react'
import Header from './components/Header'
import MainContent from './components/MainContent'
import Sidebar from './components/Sidebar'
import './styles/layout.css'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [currentTime, setCurrentTime] = useState(new Date())
  const [teamStatus, setTeamStatus] = useState({
    nuno: 'meeting',
    liliana: 'active',
    mariana: 'active',
    tiago: 'active'
  })

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  const toggleStatus = (member) => {
    const statuses = ['active', 'meeting', 'pause']
    const currentIndex = statuses.indexOf(teamStatus[member])
    const nextStatus = statuses[(currentIndex + 1) % statuses.length]
    setTeamStatus({ ...teamStatus, [member]: nextStatus })
  }

  return (
    <div className="app-container">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} currentTime={currentTime} />
      <div className="app-content">
        <MainContent activeTab={activeTab} currentTime={currentTime} />
        <Sidebar teamStatus={teamStatus} toggleStatus={toggleStatus} />
      </div>
    </div>
  )
}

export default App
