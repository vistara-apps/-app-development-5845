import React from 'react'
import WorldMap from './WorldMap'
import MetricsCards from './MetricsCards'
import RecentShipments from './RecentShipments'
import PerformanceChart from './PerformanceChart'
import AlertsPanel from './AlertsPanel'

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-dark-muted mt-1">Overview of your logistics operations</p>
      </div>

      {/* Metrics Cards */}
      <MetricsCards />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* World Map - Takes 2/3 width on xl screens */}
        <div className="xl:col-span-2">
          <WorldMap />
        </div>

        {/* Alerts Panel */}
        <div className="xl:col-span-1">
          <AlertsPanel />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceChart />
        <RecentShipments />
      </div>
    </div>
  )
}

export default Dashboard