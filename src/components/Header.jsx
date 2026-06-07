import '../styles/components/header.css'

function Header({ activeTab, setActiveTab, currentTime }) {
  const tabs = [
    { tab: 'dashboard', label: 'Dashboard' },
    { tab: 'okr', label: 'OKR' },
    { tab: 'chat', label: 'Chat' }
  ]

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="header-title">Virtual Office</h1>
          <p className="header-subtitle">
            {currentTime.toLocaleDateString('it-IT', { weekday: 'long', month: 'long', day: 'numeric' })} • {currentTime.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
        <div className="header-tabs">
          {tabs.map(item => (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab)}
              className={`tab-button ${activeTab === item.tab ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}

export default Header
