import React from 'react'
import { MapPin, Truck, Plane, Ship } from 'lucide-react'

const WorldMap = () => {
  const shipments = [
    { id: 1, lat: 40.7128, lng: -74.0060, status: 'in-transit', mode: 'truck', city: 'New York' },
    { id: 2, lat: 34.0522, lng: -118.2437, status: 'delivered', mode: 'plane', city: 'Los Angeles' },
    { id: 3, lat: 51.5074, lng: -0.1278, status: 'delayed', mode: 'ship', city: 'London' },
    { id: 4, lat: 35.6762, lng: 139.6503, status: 'in-transit', mode: 'plane', city: 'Tokyo' },
    { id: 5, lat: -33.8688, lng: 151.2093, status: 'delivered', mode: 'truck', city: 'Sydney' }
  ]

  const getModeIcon = (mode) => {
    switch (mode) {
      case 'truck': return Truck
      case 'plane': return Plane
      case 'ship': return Ship
      default: return MapPin
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'text-success'
      case 'delayed': return 'text-danger'
      case 'in-transit': return 'text-primary'
      default: return 'text-dark-muted'
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Global Shipment Tracking</h2>
        <div className="flex space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-dark-muted">Delivered</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="text-dark-muted">In Transit</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-danger rounded-full"></div>
            <span className="text-dark-muted">Delayed</span>
          </div>
        </div>
      </div>

      {/* Simplified world map representation */}
      <div className="relative bg-dark-bg rounded-lg h-80 overflow-hidden">
        {/* World map background - simplified representation */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-blue-800/20">
          <svg viewBox="0 0 800 400" className="w-full h-full opacity-30">
            {/* Simplified continent shapes */}
            <path d="M100 150 L200 120 L250 180 L200 220 L100 200 Z" fill="currentColor" className="text-dark-border"/>
            <path d="M300 100 L450 90 L480 160 L420 200 L300 180 Z" fill="currentColor" className="text-dark-border"/>
            <path d="M500 120 L650 110 L680 170 L600 210 L500 190 Z" fill="currentColor" className="text-dark-border"/>
            <path d="M150 250 L280 240 L320 300 L250 320 L150 310 Z" fill="currentColor" className="text-dark-border"/>
            <path d="M550 220 L700 210 L730 280 L650 300 L550 290 Z" fill="currentColor" className="text-dark-border"/>
          </svg>
        </div>

        {/* Shipment markers */}
        {shipments.map((shipment) => {
          const Icon = getModeIcon(shipment.mode)
          return (
            <div
              key={shipment.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={{
                left: `${(shipment.lng + 180) * (100 / 360)}%`,
                top: `${(90 - shipment.lat) * (100 / 180)}%`
              }}
            >
              <div className={`p-2 rounded-full bg-dark-surface border-2 ${
                shipment.status === 'delivered' ? 'border-success' :
                shipment.status === 'delayed' ? 'border-danger' : 'border-primary'
              } group-hover:scale-110 transition-transform`}>
                <Icon className={`h-4 w-4 ${getStatusColor(shipment.status)}`} />
              </div>
              
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-dark-surface border border-dark-border rounded-lg p-2 text-xs whitespace-nowrap">
                  <div className="text-white font-medium">{shipment.city}</div>
                  <div className="text-dark-muted capitalize">{shipment.status}</div>
                </div>
              </div>
            </div>
          )
        })}

        {/* Connection lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8"/>
            </linearGradient>
          </defs>
          {/* Sample connection lines between major hubs */}
          <path d="M200 200 Q400 100 600 180" stroke="url(#connectionGradient)" strokeWidth="2" fill="none" className="animate-pulse"/>
          <path d="M150 250 Q350 180 550 220" stroke="url(#connectionGradient)" strokeWidth="2" fill="none" className="animate-pulse"/>
        </svg>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-dark-border">
        <div className="text-center">
          <div className="text-2xl font-bold text-white">24</div>
          <div className="text-sm text-dark-muted">Active Routes</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-white">1,247</div>
          <div className="text-sm text-dark-muted">Total Shipments</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-white">94.2%</div>
          <div className="text-sm text-dark-muted">On-Time Rate</div>
        </div>
      </div>
    </div>
  )
}

export default WorldMap