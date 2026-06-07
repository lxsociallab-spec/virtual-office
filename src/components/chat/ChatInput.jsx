import '../../../styles/components/chat/chat-input.css'

function ChatInput({ value, onChange, onSend }) {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSend()
    }
  }

  return (
    <div className="chat-input-container">
      <input
        type="text"
        placeholder="Scrivi un messaggio..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={handleKeyPress}
        className="chat-input"
      />
      <button onClick={onSend} className="chat-send-btn">
        Send
      </button>
    </div>
  )
}

export default ChatInput
