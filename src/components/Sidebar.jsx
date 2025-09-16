import React from 'react'
import { 
  LayoutDashboard, 
  MapPin, 
  Truck, 
  TrendingUp, 
  Settings,
  Package,
  BarChart3
} from 'lucide-react'

const Sidebar = ({ activeView, setActiveView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tracking', label: 'Tracking', icon: MapPin },
    { id: 'carriers', label: 'Carriers', icon: Truck },
    { id: 'optimization', label: 'Optimization', icon: TrendingUp },
  ]

  return (
    <div className="w-64 bg-dark-surface border-r border-dark-border flex flex-col h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-dark-border">
        <div className="flex items-center space-x-2">
          <Package className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold text-white">RoutePulse</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveView(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    activeView === item.id 
                      ? 'bg-primary text-white' 
                      : 'text-dark-muted hover:bg-dark-border hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Settings */}
      <div className="p-4 border-t border-dark-border">
        <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-dark-muted hover:bg-dark-border hover:text-white transition-colors">
          <Settings className="h-5 w-5" />
          <span className="font-medium">Settings</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar