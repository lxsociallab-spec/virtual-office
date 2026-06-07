import { useState } from 'react'
import Dashboard from './tabs/Dashboard'
import OKR from './tabs/OKR'
import Chat from './tabs/Chat'
import '../styles/components/main-content.css'

function MainContent({ activeTab, currentTime }) {
  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: 'Liliana', avatar: 'L', color: '#d1fae5', message: 'La campagna di copywriting è pronta per review', time: '14:32' },
    { id: 2, user: 'Mariana', avatar: 'M', color: '#cffafe', message: 'Meta Ads hanno un CTR di 3.2%, come target', time: '14:28' },
    { id: 3, user: 'Tiago', avatar: 'T', color: '#e9d5ff', message: 'Dashboard aggiornato con i dati di questo mese', time: '14:15' },
    { id: 4, user: 'Nuno', avatar: 'N', color: '#fef3c7', message: 'Ottimo lavoro team! Continuiamo così', time: '14:05' }
  ])

  const handleSendMessage = (newMessage) => {
    if (newMessage.trim()) {
      setChatMessages([...chatMessages, {
        id: chatMessages.length + 1,
        user: 'Tu (CEO)',
        avatar: 'N',
        color: '#fef3c7',
        message: newMessage,
        time: currentTime.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })
      }])
    }
  }

  return (
    <main className="main-content">
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'okr' && <OKR />}
      {activeTab === 'chat' && <Chat messages={chatMessages} onSendMessage={handleSendMessage} />}
    </main>
  )
}

export default MainContent
