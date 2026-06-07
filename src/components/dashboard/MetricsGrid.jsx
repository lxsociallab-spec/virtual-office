import '../../styles/components/dashboard/metrics-grid.css'

function MetricsGrid() {
  const metrics = [
    { label: 'Conversion Rate', value: '3.24%', change: '+0.12%', color: '#0891b2' },
    { label: 'Revenue (24h)', value: '€12,450', change: '+18%', color: '#d97706' },
    { label: 'Ad Spend ROI', value: '4.8x', change: '+0.3x', color: '#3b82f6' },
    { label: 'Site Traffic', value: '24.3K', change: '+2,100', color: '#a855f7' }
  ]

  return (
    <div className="metrics-grid">
      {metrics.map((metric, idx) => (
        <div key={idx} className="metric-card">
          <div className="metric-label">{metric.label}</div>
          <div className="metric-value">{metric.value}</div>
          <div className="metric-change" style={{ color: metric.color }}>
            {metric.change}
          </div>
        </div>
      ))}
    </div>
  )
}

export default MetricsGrid
