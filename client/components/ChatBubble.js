export default function ChatBubble({ message, type, timestamp }) {
  const isUser = type === 'user'

  return (
    <div className={`
      flex ${isUser ? 'justify-end' : 'justify-start'} mb-lg
    `}>
      <div className={`
        max-w-[75%] px-lg py-md rounded-lg
        ${isUser
          ? 'bg-accent text-white rounded-br-sm'
          : 'bg-card text-primary border border-border rounded-bl-sm'
        }
      `}>
        <p className="text-md leading-relaxed whitespace-pre-wrap">
          {message}
        </p>
        {timestamp && (
          <p className={`
            text-xs mt-sm
            ${isUser ? 'text-white opacity-80' : 'text-secondary'}
          `}>
            {timestamp}
          </p>
        )}
      </div>
    </div>
  )
}