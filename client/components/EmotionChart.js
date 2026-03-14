import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area } from 'recharts'

export default function EmotionChart({ data }) {
  // Mock data for demonstration
  const chartData = [
    { day: '周一', value: 3 },
    { day: '周二', value: 4 },
    { day: '周三', value: 3.5 },
    { day: '周四', value: 4.5 },
    { day: '周五', value: 3 },
    { day: '周六', value: 2 },
    { day: '周日', value: 2.5 },
  ]

  return (
    <div className="h-48 mb-lg">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <defs>
            <linearGradient id="colorEmotion" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8B9DC3" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#8B9DC3" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E8E5E0" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#A8A5A0" />
          <YAxis
            domain={[1, 5]}
            ticks={[1, 2, 3, 4, 5]}
            tickFormatter={(value) => {
              const labels = { 1: '低落', 2: '空虚', 3: '平静', 4: '愉悦', 5: '兴奋' }
              return labels[value]
            }}
            tick={{ fontSize: 12 }}
            stroke="#A8A5A0"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E8E5E0',
              borderRadius: '8px',
              fontSize: '12px'
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#8B9DC3"
            strokeWidth={2}
            dot={false}
            fillOpacity={1}
            fill="url(#colorEmotion)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}