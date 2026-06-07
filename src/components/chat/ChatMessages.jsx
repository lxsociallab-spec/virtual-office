import '../../../styles/components/chat/chat-messages.css'

function ChatMessages({ messages }) {
  return (
    <div className="chat-messages">
      {messages.map(msg => (
        <div key={msg.id} className="chat-message">
          <div className="message-avatar" style={{ backgroundColor: msg.color }}>
            {msg.avatar}
          </div>
          <div className="message-content">
            <div className="message-header">
              <span className="message-user">{msg.user}</span>
              <span className="message-time">{msg.time}</span>
            </div>
            <div className="message-text">{msg.message}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ChatMessages
