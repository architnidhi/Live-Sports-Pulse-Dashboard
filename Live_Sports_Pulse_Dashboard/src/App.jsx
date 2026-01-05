import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const sports = ['Cricket', 'Football', 'Kabaddi']

const matches = {
  Cricket: [{ teams: 'IND vs AUS', venue: 'Delhi', time: '10:30 AM', status: 'Live' }],
  Football: [{ teams: 'FCB vs RMA', venue: 'Madrid', time: '9:00 PM', status: 'Live' }],
  Kabaddi: [{ teams: 'PAT vs BLR', venue: 'Pune', time: '7:30 PM', status: 'Upcoming' }]
}

const momentum = [
  { t: 1, value: 12 },
  { t: 2, value: 18 },
  { t: 3, value: 15 },
  { t: 4, value: 22 }
]

const players = [
  { name: 'Player A', score: 45 },
  { name: 'Player B', score: 30 }
]

export default function App() {
  const [sport, setSport] = useState('Cricket')
  const [score, setScore] = useState(156)

  useEffect(() => {
    const i = setInterval(() => setScore(s => s + Math.floor(Math.random() * 3)), 3000)
    return () => clearInterval(i)
  }, [])

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h1>Live Sports Pulse Dashboard</h1>

      <div>
        {sports.map(s => (
          <button key={s} onClick={() => setSport(s)} style={{ marginRight: 8 }}>
            {s}
          </button>
        ))}
      </div>

      <h2>{matches[sport][0].teams}</h2>
      <p>Score: {sport === 'Cricket' ? score + '/4' : '2 - 1'}</p>
      <p>{matches[sport][0].status}</p>

      <div style={{ display: 'flex', gap: 40 }}>
        <ResponsiveContainer width={300} height={200}>
          <LineChart data={momentum}>
            <XAxis dataKey="t" />
            <YAxis />
            <Tooltip />
            <Line dataKey="value" />
          </LineChart>
        </ResponsiveContainer>

        <ResponsiveContainer width={300} height={200}>
          <BarChart data={players}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="score" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}