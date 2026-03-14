import { useEffect, useState } from 'react'
import { Bell } from 'lucide-react'

export default function Header() {
  const [currentTime, setCurrentTime] = useState('')
  const [greeting, setGreeting] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const timeStr = now.toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit'
      })
      setCurrentTime(timeStr)

      const hour = now.getHours()
      if (hour < 12) setGreeting('早上好')
      else if (hour < 18) setGreeting('下午好')
      else setGreeting('晚上好')
    }

    updateTime()
    const timer = setInterval(updateTime, 60000)
    return () => clearInterval(timer)
  }, [])

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-2xl mx-auto px-lg py-md">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-xl font-semibold text-primary">
              {greeting}
            </h1>
            <p className="text-sm text-secondary">今天也要好好照顾自己</p>
          </div>
          <div className="flex items-center gap-md">
            <span className="text-lg font-medium text-primary">
              {currentTime}
            </span>
            <button className="relative p-sm rounded-lg hover:bg-background transition-colors">
              <Bell className="w-5 h-5 text-primary" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-anxiety rounded-full"></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}