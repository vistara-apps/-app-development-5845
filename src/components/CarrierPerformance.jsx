import React, { useState } from 'react'
import { Star, TrendingUp, TrendingDown, Clock, DollarSign, Package } from 'lucide-react'

const CarrierPerformance = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('30d')

  const carriers = [
    {
      id: 1,
      name: 'FastTrack Logistics',
      score: 94,
      onTimeRate: 96.2,
      costEfficiency: 92,
      totalShipments: 1247,
      avgCost: 450,
      reliability: 'Excellent',
      trend: 'up',
      issues: 2,
      lastMonth: { score: 92, onTimeRate: 94.1 }
    },
    {
      id: 2,
      name: 'AirGlobal Express',
      score: 91,
      onTimeRate: 93.8,
      costEfficiency: 88,
      totalShipments: 856,
      avgCost: 1250,
      reliability: 'Very Good',
      trend: 'up',
      issues: 3,
      lastMonth: { score: 89, onTimeRate: 91.2 }
    },
    {
      id: 3,
      name: 'Pacific Maritime',
      score: 87,
      onTimeRate: 89.4,
      costEfficiency: 95,
      totalShipments: 423,
      avgCost: 2800,
      reliability: 'Good',
      trend: 'down',
      issues: 8,
      lastMonth: { score: 90, onTimeRate: 92.1 }
    },
    {
      id: 4,
      name: 'MidWest Transport',
      score: 85,
      onTimeRate: 87.6,
      costEfficiency: 89,
      totalShipments: 692,
      avgCost: 380,
      reliability: 'Good',
      trend: 'up',
      issues: 5,
      lastMonth: { score: 82, onTimeRate: 85.3 }
    }
  ]

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-success'
    if (score >= 80) return 'text-warning'
    return 'text-danger'
  }

  const getReliabilityColor = (reliability) => {
    switch (reliability) {
      case 'Excellent': return 'text-success bg-success/10'
      case 'Very Good': return 'text-primary bg-primary/10'
      case 'Good': return 'text-warning bg-warning/10'
      default: return 'text-danger bg-danger/10'
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Carrier Performance</h1>
          <p className="text-dark-muted mt-1">Monitor and evaluate your logistics partners</p>
        </div>
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="px-4 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="1y">Last year</option>
        </select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm font-medium">Avg Performance Score</p>
              <p className="text-2xl font-bold text-white mt-1">89.2</p>
              <p className="text-sm text-success mt-1">+2.3% from last month</p>
            </div>
            <Star className="h-8 w-8 text-warning" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm font-medium">On-Time Rate</p>
              <p className="text-2xl font-bold text-white mt-1">91.8%</p>
              <p className="text-sm text-success mt-1">+1.2% from last month</p>
            </div>
            <Clock className="h-8 w-8 text-primary" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm font-medium">Cost Efficiency</p>
              <p className="text-2xl font-bold text-white mt-1">91.0%</p>
              <p className="text-sm text-success mt-1">+0.8% from last month</p>
            </div>
            <DollarSign className="h-8 w-8 text-success" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm font-medium">Total Issues</p>
              <p className="text-2xl font-bold text-white mt-1">18</p>
              <p className="text-sm text-danger mt-1">+3 from last month</p>
            </div>
            <Package className="h-8 w-8 text-danger" />
          </div>
        </div>
      </div>

      {/* Carrier Scorecards */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Carrier Scorecards</h2>
        
        {carriers.map((carrier) => (
          <div key={carrier.id} className="card p-6">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Carrier Info */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">{carrier.name}</h3>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getReliabilityColor(carrier.reliability)}`}>
                      {carrier.reliability}
                    </span>
                    {carrier.trend === 'up' ? (
                      <TrendingUp className="h-5 w-5 text-success" />
                    ) : (
                      <TrendingDown className="h-5 w-5 text-danger" />
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
                  <div>
                    <div className="text-dark-muted mb-1">Performance Score</div>
                    <div className={`text-xl font-bold ${getScoreColor(carrier.score)}`}>
                      {carrier.score}
                    </div>
                    <div className="text-xs text-dark-muted">
                      {carrier.score > carrier.lastMonth.score ? '+' : ''}
                      {(carrier.score - carrier.lastMonth.score).toFixed(1)} from last month
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-dark-muted mb-1">On-Time Rate</div>
                    <div className="text-white font-semibold">{carrier.onTimeRate}%</div>
                    <div className="text-xs text-dark-muted">
                      {carrier.onTimeRate > carrier.lastMonth.onTimeRate ? '+' : ''}
                      {(carrier.onTimeRate - carrier.lastMonth.onTimeRate).toFixed(1)}%
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-dark-muted mb-1">Cost Efficiency</div>
                    <div className="text-white font-semibold">{carrier.costEfficiency}%</div>
                  </div>
                  
                  <div>
                    <div className="text-dark-muted mb-1">Total Shipments</div>
                    <div className="text-white font-semibold">{carrier.totalShipments.toLocaleString()}</div>
                  </div>
                  
                  <div>
                    <div className="text-dark-muted mb-1">Avg Cost</div>
                    <div className="text-white font-semibold">${carrier.avgCost}</div>
                  </div>
                  
                  <div>
                    <div className="text-dark-muted mb-1">Active Issues</div>
                    <div className={`font-semibold ${carrier.issues > 5 ? 'text-danger' : 'text-white'}`}>
                      {carrier.issues}
                    </div>
                  </div>
                </div>
              </div>

              {/* Performance Visualization */}
              <div className="lg:w-80">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-dark-muted">On-Time Performance</span>
                      <span className="text-white">{carrier.onTimeRate}%</span>
                    </div>
                    <div className="w-full bg-dark-border rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${carrier.onTimeRate}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-dark-muted">Cost Efficiency</span>
                      <span className="text-white">{carrier.costEfficiency}%</span>
                    </div>
                    <div className="w-full bg-dark-border rounded-full h-2">
                      <div 
                        className="bg-success h-2 rounded-full"
                        style={{ width: `${carrier.costEfficiency}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-dark-muted">Overall Score</span>
                      <span className="text-white">{carrier.score}</span>
                    </div>
                    <div className="w-full bg-dark-border rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${getScoreColor(carrier.score).replace('text-', 'bg-')}`}
                        style={{ width: `${carrier.score}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2 mt-4">
                  <button className="btn-outline flex-1 text-sm py-2">View Details</button>
                  <button className="btn-primary flex-1 text-sm py-2">Negotiate</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CarrierPerformance