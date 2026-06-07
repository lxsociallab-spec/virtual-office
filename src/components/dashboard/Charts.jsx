import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import '../../styles/components/dashboard/charts.css'

function Charts() {
  const revenueData = [
    { day: 'Lun', revenue: 8500, target: 9000 },
    { day: 'Mar', revenue: 9200, target: 9000 },
    { day: 'Mer', revenue: 10100, target: 9000 },
    { day: 'Gio', revenue: 9800, target: 9000 },
    { day: 'Ven', revenue: 12450, target: 10000 },
    { day: 'Sab', revenue: 7200, target: 8000 },
    { day: 'Dom', revenue: 5100, target: 7000 }
  ]

  const trafficData = [
    { day: 'Lun', traffic: 3200, conversion: 2.8 },
    { day: 'Mar', traffic: 3800, conversion: 2.9 },
    { day: 'Mer', traffic: 4200, conversion: 3.1 },
    { day: 'Gio', traffic: 3900, conversion: 3.0 },
    { day: 'Ven', traffic: 5100, conversion: 3.2 },
    { day: 'Sab', traffic: 2100, conversion: 2.6 },
    { day: 'Dom', traffic: 1800, conversion: 2.4 }
  ]

  return (
    <div className="charts-container">
      <div className="chart-card">
        <h3 className="chart-title">Revenue trend</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-tertiary)" />
            <XAxis dataKey="day" stroke="var(--color-text-secondary)" />
            <YAxis stroke="var(--color-text-secondary)" />
            <Tooltip contentStyle={{ background: 'var(--color-background-secondary)', border: '1px solid var(--color-border-tertiary)', borderRadius: '6px' }} />
            <Line type="monotone" dataKey="revenue" stroke="#d97706" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="target" stroke="var(--color-border-tertiary)" strokeWidth={1} strokeDasharray="5 5" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <h3 className="chart-title">Traffic & conversion</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={trafficData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-tertiary)" />
            <XAxis dataKey="day" stroke="var(--color-text-secondary)" />
            <YAxis stroke="var(--color-text-secondary)" />
            <Tooltip contentStyle={{ background: 'var(--color-background-secondary)', border: '1px solid var(--color-border-tertiary)', borderRadius: '6px' }} />
            <Bar dataKey="traffic" fill="#0891b2" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Charts
