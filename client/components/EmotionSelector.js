export default function EmotionSelector({ selectedEmotion, onEmotionSelect }) {
  const emotions = [
    { id: 'anxiety', label: '焦虑', icon: '😰', color: 'anxiety' },
    { id: 'emptiness', label: '空虚', icon: '😔', color: 'emptiness' },
    { id: 'low', label: '低落', icon: '😢', color: 'low' },
    { id: 'calm', label: '平静', icon: '😌', color: 'calm' },
    { id: 'happy', label: '愉悦', icon: '😊', color: 'happy' },
  ]

  return (
    <div className="grid grid-cols-5 gap-md mb-lg">
      {emotions.map((emotion) => (
        <button
          key={emotion.id}
          onClick={() => onEmotionSelect(emotion.id)}
          className={`
            flex flex-col items-center p-md rounded-lg border-2 transition-all
            ${selectedEmotion === emotion.id
              ? `border-${emotion.color} bg-${emotion.color} bg-opacity-10`
              : 'border-border hover:border-accent'
            }
          `}
        >
          <span className="text-2xl mb-sm">{emotion.icon}</span>
          <span className={`
            text-sm font-medium
            ${selectedEmotion === emotion.id ? 'text-primary' : 'text-secondary'}
          `}>
            {emotion.label}
          </span>
        </button>
      ))}
    </div>
  )
}