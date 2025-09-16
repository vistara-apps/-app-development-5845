import React from 'react'
import { MoreVertical, Truck, Plane, Ship } from 'lucide-react'

const RecentShipments = () => {
  const shipments = [
    {
      id: 'RT-2024-089',
      origin: 'New York, NY',
      destination: 'Los Angeles, CA',
      status: 'In Transit',
      eta: '2024-01-15 14:30',
      mode: 'truck',
      carrier: 'FastTrack Logistics'
    },
    {
      id: 'RT-2024-090',
      origin: 'Miami, FL',
      destination: 'London, UK',
      status: 'Customs',
      eta: '2024-01-16 09:15',
      mode: 'plane',
      carrier: 'AirGlobal Express'
    },
    {
      id: 'RT-2024-091',
      origin: 'Seattle, WA',
      destination: 'Tokyo, JP',
      status: 'Delivered',
      eta: '2024-01-14 16:45',
      mode: 'ship',
      carrier: 'Pacific Maritime'
    },
    {
      id: 'RT-2024-092',
      origin: 'Chicago, IL',
      destination: 'Dallas, TX',
      status: 'Delayed',
      eta: '2024-01-15 11:20',
      mode: 'truck',
      carrier: 'MidWest Transport'
    }
  ]

  const getModeIcon = (mode) => {
    switch (mode) {
      case 'truck': return Truck
      case 'plane': return Plane
      case 'ship': return Ship
      default: return Truck
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'text-success bg-success/10'
      case 'Delayed': return 'text-danger bg-danger/10'
      case 'In Transit': return 'text-primary bg-primary/10'
      case 'Customs': return 'text-warning bg-warning/10'
      default: return 'text-dark-muted bg-dark-border/10'
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Recent Shipments</h2>
        <button className="text-sm text-primary hover:text-blue-400">View All</button>
      </div>

      <div className="space-y-4">
        {shipments.map((shipment) => {
          const Icon = getModeIcon(shipment.mode)
          return (
            <div key={shipment.id} className="flex items-center space-x-4 p-4 rounded-lg bg-dark-bg border border-dark-border hover:bg-dark-border/50 transition-colors">
              <div className="p-2 rounded-lg bg-dark-surface">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-white">{shipment.id}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(shipment.status)}`}>
                    {shipment.status}
                  </span>
                </div>
                <p className="text-sm text-dark-muted mt-1">
                  {shipment.origin} → {shipment.destination}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-dark-muted">{shipment.carrier}</span>
                  <span className="text-xs text-dark-muted">ETA: {shipment.eta}</span>
                </div>
              </div>

              <button className="p-1 text-dark-muted hover:text-white">
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default RecentShipments