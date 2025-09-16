import React from 'react'
import { AlertTriangle, Clock, CheckCircle, XCircle } from 'lucide-react'

const AlertsPanel = () => {
  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: 'Weather Delay Expected',
      message: 'Shipment RT-2024-001 may experience 2-3 hour delay due to severe weather in Chicago.',
      time: '5 min ago',
      icon: AlertTriangle
    },
    {
      id: 2,
      type: 'error',
      title: 'Carrier Issue',
      message: 'TransGlobal missed pickup for shipment RT-2024-045. Automatic rerouting initiated.',
      time: '12 min ago',
      icon: XCircle
    },
    {
      id: 3,
      type: 'success',
      title: 'Early Delivery',
      message: 'Shipment RT-2024-038 delivered 4 hours ahead of schedule to Los Angeles.',
      time: '1 hour ago',
      icon: CheckCircle
    },
    {
      id: 4,
      type: 'info',
      title: 'Route Optimization',
      message: 'New optimal route found for Seattle deliveries. Potential savings: $2,400.',
      time: '2 hours ago',
      icon: Clock
    }
  ]

  const getAlertStyles = (type) => {
    switch (type) {
      case 'warning':
        return 'bg-warning/10 border-warning text-warning'
      case 'error':
        return 'bg-danger/10 border-danger text-danger'
      case 'success':
        return 'bg-success/10 border-success text-success'
      case 'info':
        return 'bg-primary/10 border-primary text-primary'
      default:
        return 'bg-dark-border border-dark-border text-dark-muted'
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Recent Alerts</h2>
        <button className="text-sm text-primary hover:text-blue-400">View All</button>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => {
          const Icon = alert.icon
          return (
            <div key={alert.id} className="flex space-x-3 p-4 rounded-lg bg-dark-bg border border-dark-border hover:bg-dark-border/50 transition-colors">
              <div className={`p-2 rounded-full ${getAlertStyles(alert.type)}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-white">{alert.title}</h3>
                  <span className="text-xs text-dark-muted">{alert.time}</span>
                </div>
                <p className="text-sm text-dark-muted mt-1">{alert.message}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-dark-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-dark-muted">Alert Summary</span>
          <div className="flex space-x-4">
            <span className="text-danger">2 Critical</span>
            <span className="text-warning">3 Warning</span>
            <span className="text-success">8 Resolved</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AlertsPanel