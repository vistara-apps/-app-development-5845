import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import ShipmentTracker from './components/ShipmentTracker'
import CarrierPerformance from './components/CarrierPerformance'
import CostOptimization from './components/CostOptimization'

function App() {
  const [activeView, setActiveView] = useState('dashboard')

  const renderMainContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'tracking':
        return <ShipmentTracker />
      case 'carriers':
        return <CarrierPerformance />
      case 'optimization':
        return <CostOptimization />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar activeView={activeView} setActiveView={setActiveView} />
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            {renderMainContent()}
          </main>
        </div>
      </div>
    </div>
  )
}

export default App