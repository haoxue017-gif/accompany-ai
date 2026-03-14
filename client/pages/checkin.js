import { useState, useEffect } from 'react'
import Header from '../components/Header'
import EmotionSelector from '../components/EmotionSelector'
import ChatBubble from '../components/ChatBubble'
import ActionSuggestion from '../components/ActionSuggestion'

export default function Checkin() {
  const [step, setStep] = useState('emotion') // emotion, intensity, reason, action
  const [selectedEmotion, setSelectedEmotion] = useState(null)
  const [intensity, setIntensity] = useState(3)
  const [reason, setReason] = useState('')
  const [conversation, setConversation] = useState([])
  const [suggestion, setSuggestion] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // 启动对话
    startDialogue()
  }, [])

  const startDialogue = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/dialogue/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })
      const data = await response.json()
      if (data.success) {
        setConversation(prev => [...prev, {
          message: data.message,
          type: 'ai',
          timestamp: '现在'
        }])
      }
    } catch (error) {
      console.error('启动对话失败:', error)
      setConversation(prev => [...prev, {
        message: '今天感觉怎么样？请选择最接近的情绪状态',
        type: 'ai',
        timestamp: '现在'
      }])
    }
  }

  const handleEmotionSelect = async (emotion) => {
    setSelectedEmotion(emotion)
    setIsLoading(true)

    const emotionLabels = {
      anxiety: '焦虑',
      emptiness: '空虚',
      low: '低落',
      calm: '平静',
      happy: '愉悦'
    }

    setConversation(prev => [...prev, {
      message: `今天我感觉${emotionLabels[emotion]}`,
      type: 'user',
      timestamp: '现在'
    }])

    try {
      const response = await fetch('http://localhost:3001/api/dialogue/emotion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emotion, intensity })
      })
      const data = await response.json()
      if (data.success) {
        setConversation(prev => [...prev, {
          message: data.message,
          type: 'ai',
          timestamp: '现在'
        }])
        setStep('intensity')
      }
    } catch (error) {
      console.error('处理情绪失败:', error)
      setConversation(prev => [...prev, {
        message: `我理解你的${emotionLabels[emotion]}情绪。这种情绪的强度如何？`,
        type: 'ai',
        timestamp: '现在'
      }])
      setStep('intensity')
    } finally {
      setIsLoading(false)
    }
  }

  const handleIntensity = async () => {
    setIsLoading(true)

    setConversation(prev => [...prev, {
      message: `强度${intensity}/5`,
      type: 'user',
      timestamp: '现在'
    }])

    try {
      const response = await fetch('http://localhost:3001/api/dialogue/reason', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason })
      })
      const data = await response.json()
      if (data.success) {
        setConversation(prev => [...prev, {
          message: data.message,
          type: 'ai',
          timestamp: '现在'
        }])
        setStep('reason')
      }
    } catch (error) {
      console.error('处理原因失败:', error)
      setConversation(prev => [...prev, {
        message: '谢谢分享。是什么让你产生这种情绪呢？',
        type: 'ai',
        timestamp: '现在'
      }])
      setStep('reason')
    } finally {
      setIsLoading(false)
    }
  }

  const handleComplete = async () => {
    setIsLoading(true)

    setConversation(prev => [...prev, {
      message: '感谢你完成今天的签到。记住，情绪是暂时的，你是可以掌控它的主人。',
      type: 'ai',
      timestamp: '现在'
    }])

    try {
      const response = await fetch('http://localhost:3001/api/dialogue/action-suggestion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emotion: selectedEmotion, intensity, reason })
      })
      const data = await response.json()
      if (data.success) {
        setSuggestion(data.actionSuggestion)
        setConversation(prev => [...prev, {
          message: data.actionSuggestion,
          type: 'ai',
          timestamp: '现在'
        }, {
          message: data.message,
          type: 'ai',
          timestamp: '现在'
        }])
        setStep('action')
      }
    } catch (error) {
      console.error('生成微行动建议失败:', error)
      const defaultSuggestions = {
        anxiety: '深呼吸3次，每次4秒吸气，4秒屏息，4秒呼气',
        emptiness: '给朋友发条消息，分享一件开心的事',
        low: '听一首喜欢的歌，跟着哼唱',
        calm: '记录下此刻的平静感受',
        happy: '分享这份快乐给身边的人'
      }
      setSuggestion(defaultSuggestions[selectedEmotion] || '深呼吸几次，让自己慢慢平静下来')
      setStep('action')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-2xl mx-auto px-lg py-xl">
        {/* 进度指示器 */}
        <div className="flex items-center justify-center mb-xl">
          <div className="flex items-center gap-sm">
            <div className={`w-3 h-3 rounded-full ${step === 'emotion' ? 'bg-accent' : 'bg-border'}`}></div>
            <div className="w-12 h-px bg-border"></div>
            <div className={`w-3 h-3 rounded-full ${step === 'intensity' ? 'bg-accent' : 'bg-border'}`}></div>
            <div className="w-12 h-px bg-border"></div>
            <div className={`w-3 h-3 rounded-full ${step === 'reason' ? 'bg-accent' : 'bg-border'}`}></div>
            <div className="w-12 h-px bg-border"></div>
            <div className={`w-3 h-3 rounded-full ${step === 'action' ? 'bg-accent' : 'bg-border'}`}></div>
          </div>
        </div>

        {/* 对话区域 */}
        <div className="mb-xl">
          {conversation.map((msg, index) => (
            <ChatBubble
              key={index}
              message={msg.message}
              type={msg.type}
              timestamp={msg.timestamp}
            />
          ))}
        </div>

        {/* 步骤内容 */}
        {step === 'emotion' && (
          <div>
            <EmotionSelector selectedEmotion={selectedEmotion} onEmotionSelect={handleEmotionSelect} />
          </div>
        )}

        {step === 'intensity' && (
          <div className="bg-card rounded-lg p-lg">
            <h3 className="text-lg font-semibold text-primary mb-md">
              情绪强度
            </h3>
            <div className="mb-lg">
              <input
                type="range"
                min="1"
                max="5"
                value={intensity}
                onChange={(e) => setIntensity(e.target.value)}
                className="w-full accent-accent"
              />
              <div className="flex justify-between text-sm text-secondary mt-sm">
                <span>轻微</span>
                <span>中等</span>
                <span>强烈</span>
              </div>
            </div>
            <button
              onClick={handleIntensity}
              disabled={isLoading}
              className="w-full bg-accent text-white py-md rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? '思考中...' : '继续'}
            </button>
          </div>
        )}

        {step === 'reason' && (
          <div className="bg-card rounded-lg p-lg">
            <h3 className="text-lg font-semibold text-primary mb-md">
              原因说明
            </h3>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="可以简单描述一下原因..."
              className="w-full p-md border border-border rounded-lg resize-none focus:outline-none focus:border-accent"
              rows="3"
            />
            <button
              onClick={handleComplete}
              className="w-full bg-accent text-white py-md rounded-lg font-medium mt-md"
            >
              完成签到
            </button>
          </div>
        )}

        {step === 'action' && suggestion && (
          <div className="bg-card rounded-lg p-lg">
            <ActionSuggestion action={suggestion} />
            <div className="flex gap-md mt-lg">
              <button className="flex-1 bg-accent text-white py-md rounded-lg font-medium">
                保存记录
              </button>
              <button className="flex-1 border border-border text-primary py-md rounded-lg font-medium">
                返回首页
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}