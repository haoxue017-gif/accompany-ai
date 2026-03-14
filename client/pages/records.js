import { useState } from 'react'
import Header from '../components/Header'
import EmotionChart from '../components/EmotionChart'

export default function Records() {
  const [timeRange, setTimeRange] = useState('week') // week, month
  const [selectedDay, setSelectedDay] = useState('2024-01-15')

  // Mock data for demonstration
  const emotionRecords = [
    { date: '2024-01-15', emotion: '焦虑', intensity: 3, note: '考试压力' },
    { date: '2024-01-14', emotion: '平静', intensity: 4, note: '休息日' },
    { date: '2024-01-13', emotion: '低落', intensity: 2, note: '天气不好' },
    { date: '2024-01-12', emotion: '愉悦', intensity: 5, note: '和朋友聚餐' },
    { date: '2024-01-11', emotion: '空虚', intensity: 3, note: '周末结束' },
  ]

  const getEmotionColor = (emotion) => {
    const colors = {
      '焦虑': 'anxiety',
      '空虚': 'emptiness',
      '低落': 'low',
      '平静': 'calm',
      '愉悦': 'happy'
    }
    return colors[emotion] || 'primary'
  }

  const getEmotionIcon = (emotion) => {
    const icons = {
      '焦虑': '😰',
      '空虚': '😔',
      '低落': '😢',
      '平静': '😌',
      '愉悦': '😊'
    }
    return icons[emotion] || '😐'
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-2xl mx-auto px-lg py-xl">
        {/* 时间范围选择 */}
        <div className="bg-card rounded-lg p-md mb-xl">
          <div className="flex gap-sm">
            <button
              onClick={() => setTimeRange('week')}
              className={`
                flex-1 py-sm rounded-md text-sm font-medium transition-colors
                ${timeRange === 'week' ? 'bg-accent text-white' : 'bg-background text-secondary'}
              `}
            >
              本周
            </button>
            <button
              onClick={() => setTimeRange('month')}
              className={`
                flex-1 py-sm rounded-md text-sm font-medium transition-colors
                ${timeRange === 'month' ? 'bg-accent text-white' : 'bg-background text-secondary'}
              `}
            >
              本月
            </button>
          </div>
        </div>

        {/* 情绪曲线图表 */}
        <div className="bg-card rounded-lg p-lg mb-xl">
          <h2 className="text-lg font-semibold text-primary mb-md">
            📊 情绪趋势
          </h2>
          <EmotionChart />
        </div>

        {/* 情绪记录列表 */}
        <div className="bg-card rounded-lg p-lg">
          <h2 className="text-lg font-semibold text-primary mb-md">
            📝 情绪记录
          </h2>
          <div className="space-md">
            {emotionRecords.map((record, index) => (
              <div
                key={index}
                className={`
                  p-md rounded-lg border cursor-pointer transition-all
                  ${selectedDay === record.date
                    ? `border-${getEmotionColor(record.emotion)} bg-${getEmotionColor(record.emotion)} bg-opacity-10`
                    : 'border-border hover:border-accent'
                  }
                `}
                onClick={() => setSelectedDay(record.date)}
              >
                <div className="flex items-center justify-between mb-sm">
                  <div className="flex items-center gap-md">
                    <span className="text-2xl">{getEmotionIcon(record.emotion)}</span>
                    <div>
                      <p className="text-md font-medium text-primary">
                        {record.emotion}
                      </p>
                      <p className="text-xs text-secondary">
                        {record.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-primary">
                      {record.intensity}/5
                    </p>
                    <p className="text-xs text-secondary">强度</p>
                  </div>
                </div>
                {record.note && (
                  <p className="text-sm text-secondary mt-sm">
                    {record.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 今日总结 */}
        <div className="bg-card rounded-lg p-lg mt-xl">
          <h2 className="text-lg font-semibold text-primary mb-md">
            📈 今日总结
          </h2>
          <div className="grid grid-cols-3 gap-md">
            <div className="text-center p-md bg-background rounded-lg">
              <p className="text-2xl font-semibold text-accent">3.2</p>
              <p className="text-xs text-secondary">平均情绪值</p>
            </div>
            <div className="text-center p-md bg-background rounded-lg">
              <p className="text-2xl font-semibold text-anxiety">4次</p>
              <p className="text-xs text-secondary">焦虑天数</p>
            </div>
            <div className="text-center p-md bg-background rounded-lg">
              <p className="text-2xl font-semibold text-calm">3次</p>
              <p className="text-xs text-secondary">平静天数</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}