import React from 'react'
import { Bell, Search, User, Menu } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-dark-surface border-b border-dark-border px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex items-center justify-between">
        {/* Mobile menu button */}
        <button className="lg:hidden p-2 text-dark-muted hover:text-white">
          <Menu className="h-6 w-6" />
        </button>

        {/* Search */}
        <div className="flex-1 max-w-lg mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-dark-muted" />
            <input
              type="text"
              placeholder="Search shipments, carriers..."
              className="w-full pl-10 pr-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <button className="p-2 text-dark-muted hover:text-white relative">
            <Bell className="h-6 w-6" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-accent rounded-full"></span>
          </button>
          
          <button className="flex items-center space-x-2 p-2 text-dark-muted hover:text-white">
            <User className="h-6 w-6" />
            <span className="hidden sm:block font-medium">John Doe</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header