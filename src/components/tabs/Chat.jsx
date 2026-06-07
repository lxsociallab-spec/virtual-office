import { useState } from 'react'
import ChatMessages from '../chat/ChatMessages'
import ChatInput from '../chat/ChatInput'
import '../../styles/components/tabs/chat.css'

function Chat({ messages, onSendMessage }) {
  const [newMessage, setNewMessage] = useState('')

  const handleSend = () => {
    onSendMessage(newMessage)
    setNewMessage('')
  }

  return (
    <div className="chat-tab">
      <ChatMessages messages={messages} />
      <ChatInput value={newMessage} onChange={setNewMessage} onSend={handleSend} />
    </div>
  )
}

export default Chat
