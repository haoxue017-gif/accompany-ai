import { useState } from 'react'
import Header from '../components/Header'
import EmotionChart from '../components/EmotionChart'
import ActionSuggestion from '../components/ActionSuggestion'

export default function Home() {
  const [userName] = useState('小美')
  const [currentEmotion] = useState('焦虑')
  const [suggestion] = useState('去阳光下散步10分钟，深呼吸几次，让自然光帮助你调节情绪')

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-2xl mx-auto px-lg py-xl">
        {/* 欢迎区域 */}
        <div className="text-center mb-xxl">
          <h2 className="text-xl font-semibold text-primary mb-md">
            早安，{userName}
          </h2>
          <p className="text-md text-secondary mb-lg">
            今天也要好好照顾自己的情绪哦
          </p>
          <button className="bg-accent text-white px-xl py-md rounded-lg font-medium hover:bg-opacity-90 transition-colors">
            开始今日签到
          </button>
        </div>

        {/* 情绪趋势图表 */}
        <div className="bg-card rounded-lg p-lg mb-xl">
          <h3 className="text-lg font-semibold text-primary mb-md">
            📊 近7天情绪趋势
          </h3>
          <EmotionChart />
          <div className="flex items-center justify-between mt-md">
            <div className="flex items-center gap-sm">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-sm text-secondary">情绪值</span>
            </div>
            <span className="text-sm text-secondary">当前: {currentEmotion}</span>
          </div>
        </div>

        {/* 今日微行动 */}
        <div className="bg-card rounded-lg p-lg mb-xl">
          <ActionSuggestion action={suggestion} />
        </div>

        {/* 快速情绪记录 */}
        <div className="bg-card rounded-lg p-lg">
          <h3 className="text-lg font-semibold text-primary mb-md">
            今天感觉如何？
          </h3>
          <div className="flex gap-sm">
            <button className="flex-1 p-md border-2 border-border rounded-lg hover:border-accent transition-colors">
              😰 <span className="ml-sm text-sm">焦虑</span>
            </button>
            <button className="flex-1 p-md border-2 border-border rounded-lg hover:border-accent transition-colors">
              😔 <span className="ml-sm text-sm">空虚</span>
            </button>
            <button className="flex-1 p-md border-2 border-border rounded-lg hover:border-accent transition-colors">
              😌 <span className="ml-sm text-sm">平静</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}