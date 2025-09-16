import React from 'react'
import { Package, Clock, TrendingUp, AlertCircle } from 'lucide-react'

const MetricsCards = () => {
  const metrics = [
    {
      title: 'Active Shipments',
      value: '1,247',
      change: '+12%',
      changeType: 'positive',
      icon: Package,
      color: 'text-primary'
    },
    {
      title: 'On-Time Delivery',
      value: '94.2%',
      change: '+2.1%',
      changeType: 'positive',
      icon: Clock,
      color: 'text-success'
    },
    {
      title: 'Cost Savings',
      value: '$42.1K',
      change: '+8.3%',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'text-secondary'
    },
    {
      title: 'Exceptions',
      value: '23',
      change: '-15%',
      changeType: 'negative',
      icon: AlertCircle,
      color: 'text-warning'
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon
        return (
          <div key={index} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-muted text-sm font-medium">{metric.title}</p>
                <p className="text-2xl font-bold text-white mt-1">{metric.value}</p>
                <p className={`text-sm mt-1 ${
                  metric.changeType === 'positive' ? 'text-success' : 'text-danger'
                }`}>
                  {metric.change} from last month
                </p>
              </div>
              <div className={`p-3 rounded-lg bg-dark-bg ${metric.color}`}>
                <Icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default MetricsCards