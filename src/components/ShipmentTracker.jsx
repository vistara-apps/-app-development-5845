import React, { useState } from 'react'
import { Search, Filter, MapPin, Clock, Package, Truck } from 'lucide-react'

const ShipmentTracker = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')

  const shipments = [
    {
      id: 'RT-2024-089',
      origin: 'New York, NY',
      destination: 'Los Angeles, CA',
      status: 'In Transit',
      progress: 65,
      eta: '2024-01-15 14:30',
      mode: 'Ground',
      carrier: 'FastTrack Logistics',
      lastUpdate: '2 hours ago',
      currentLocation: 'Denver, CO'
    },
    {
      id: 'RT-2024-090',
      origin: 'Miami, FL',
      destination: 'London, UK',
      status: 'Customs',
      progress: 85,
      eta: '2024-01-16 09:15',
      mode: 'Air',
      carrier: 'AirGlobal Express',
      lastUpdate: '45 minutes ago',
      currentLocation: 'Heathrow Airport'
    },
    {
      id: 'RT-2024-091',
      origin: 'Seattle, WA',
      destination: 'Tokyo, JP',
      status: 'Delivered',
      progress: 100,
      eta: '2024-01-14 16:45',
      mode: 'Ocean',
      carrier: 'Pacific Maritime',
      lastUpdate: '1 day ago',
      currentLocation: 'Tokyo Port'
    },
    {
      id: 'RT-2024-092',
      origin: 'Chicago, IL',
      destination: 'Dallas, TX',
      status: 'Delayed',
      progress: 40,
      eta: '2024-01-15 11:20',
      mode: 'Ground',
      carrier: 'MidWest Transport',
      lastUpdate: '30 minutes ago',
      currentLocation: 'Kansas City, MO'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'text-success bg-success/10'
      case 'Delayed': return 'text-danger bg-danger/10'
      case 'In Transit': return 'text-primary bg-primary/10'
      case 'Customs': return 'text-warning bg-warning/10'
      default: return 'text-dark-muted bg-dark-border/10'
    }
  }

  const filteredShipments = shipments.filter(shipment => {
    const matchesSearch = shipment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         shipment.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         shipment.destination.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || shipment.status.toLowerCase() === selectedStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Shipment Tracking</h1>
        <p className="text-dark-muted mt-1">Real-time visibility into all your shipments</p>
      </div>

      {/* Filters */}
      <div className="card p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-dark-muted" />
              <input
                type="text"
                placeholder="Search by shipment ID, origin, or destination..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Statuses</option>
              <option value="in transit">In Transit</option>
              <option value="delivered">Delivered</option>
              <option value="delayed">Delayed</option>
              <option value="customs">Customs</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text hover:bg-dark-border transition-colors">
              <Filter className="h-4 w-4" />
              <span>More Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Shipments List */}
      <div className="space-y-4">
        {filteredShipments.map((shipment) => (
          <div key={shipment.id} className="card p-6">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              {/* Shipment Info */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">{shipment.id}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(shipment.status)}`}>
                    {shipment.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div>
                    <div className="flex items-center space-x-2 text-dark-muted mb-1">
                      <Package className="h-4 w-4" />
                      <span>Origin</span>
                    </div>
                    <div className="text-white">{shipment.origin}</div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 text-dark-muted mb-1">
                      <MapPin className="h-4 w-4" />
                      <span>Destination</span>
                    </div>
                    <div className="text-white">{shipment.destination}</div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 text-dark-muted mb-1">
                      <Truck className="h-4 w-4" />
                      <span>Current Location</span>
                    </div>
                    <div className="text-white">{shipment.currentLocation}</div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 text-dark-muted mb-1">
                      <Clock className="h-4 w-4" />
                      <span>ETA</span>
                    </div>
                    <div className="text-white">{shipment.eta}</div>
                  </div>
                </div>
              </div>

              {/* Progress */}
              <div className="lg:w-64">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-dark-muted">Progress</span>
                  <span className="text-white">{shipment.progress}%</span>
                </div>
                <div className="w-full bg-dark-border rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${shipment.progress}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-xs mt-2">
                  <span className="text-dark-muted">{shipment.carrier}</span>
                  <span className="text-dark-muted">Updated {shipment.lastUpdate}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredShipments.length === 0 && (
        <div className="card p-12 text-center">
          <Package className="h-12 w-12 text-dark-muted mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">No shipments found</h3>
          <p className="text-dark-muted">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}

export default ShipmentTracker