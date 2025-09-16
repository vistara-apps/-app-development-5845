import React, { useState } from 'react'
import { DollarSign, TrendingDown, Target, Zap, BarChart3, ArrowRight } from 'lucide-react'

const CostOptimization = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d')

  const optimizations = [
    {
      id: 1,
      title: 'Route Consolidation - West Coast',
      description: 'Combine 3 separate routes into 1 optimized multi-stop route',
      savings: 2400,
      impact: 'High',
      effort: 'Low',
      timeline: '2-3 days',
      status: 'recommended',
      routes: ['LA → SF', 'LA → Portland', 'LA → Seattle'],
      newRoute: 'LA → SF → Portland → Seattle'
    },
    {
      id: 2,
      title: 'Carrier Rate Negotiation',
      description: 'Leverage volume discounts with FastTrack Logistics',
      savings: 1800,
      impact: 'Medium',
      effort: 'Medium',
      timeline: '1-2 weeks',
      status: 'in-progress',
      details: 'Current volume: 1,247 shipments/month qualifies for Tier 2 pricing'
    },
    {
      id: 3,
      title: 'Mode Optimization - Chicago Hub',
      description: 'Switch from air to ground for non-urgent shipments',
      savings: 3200,
      impact: 'High',
      effort: 'Low',
      timeline: '1 week',
      status: 'recommended',
      details: '45% of air shipments are non-urgent and can use ground transport'
    },
    {
      id: 4,
      title: 'Load Optimization',
      description: 'Improve container utilization rates',
      savings: 950,
      impact: 'Low',
      effort: 'High',
      timeline: '3-4 weeks',
      status: 'pending',
      details: 'Current avg utilization: 67%, target: 85%'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'recommended': return 'text-success bg-success/10'
      case 'in-progress': return 'text-primary bg-primary/10'
      case 'pending': return 'text-warning bg-warning/10'
      default: return 'text-dark-muted bg-dark-border/10'
    }
  }

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High': return 'text-success'
      case 'Medium': return 'text-warning'
      case 'Low': return 'text-dark-muted'
      default: return 'text-dark-muted'
    }
  }

  const totalSavings = optimizations.reduce((sum, opt) => sum + opt.savings, 0)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Cost Optimization</h1>
          <p className="text-dark-muted mt-1">Identify and implement cost-saving opportunities</p>
        </div>
        <select
          value={selectedTimeframe}
          onChange={(e) => setSelectedTimeframe(e.target.value)}
          className="px-4 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
        </select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm font-medium">Potential Savings</p>
              <p className="text-2xl font-bold text-white mt-1">${totalSavings.toLocaleString()}</p>
              <p className="text-sm text-success mt-1">Per month</p>
            </div>
            <DollarSign className="h-8 w-8 text-success" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm font-medium">Cost Reduction</p>
              <p className="text-2xl font-bold text-white mt-1">18.5%</p>
              <p className="text-sm text-success mt-1">From current spend</p>
            </div>
            <TrendingDown className="h-8 w-8 text-success" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm font-medium">Active Optimizations</p>
              <p className="text-2xl font-bold text-white mt-1">4</p>
              <p className="text-sm text-primary mt-1">In progress</p>
            </div>
            <Zap className="h-8 w-8 text-primary" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm font-medium">ROI Target</p>
              <p className="text-2xl font-bold text-white mt-1">320%</p>
              <p className="text-sm text-warning mt-1">12-month projection</p>
            </div>
            <Target className="h-8 w-8 text-warning" />
          </div>
        </div>
      </div>

      {/* Cost Breakdown Chart */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Monthly Cost Breakdown</h2>
          <BarChart3 className="h-5 w-5 text-primary" />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Current vs Optimized */}
          <div>
            <h3 className="text-lg font-medium text-white mb-4">Current vs Optimized Costs</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-dark-muted">Transportation</span>
                  <span className="text-white">$45,200 → $38,100</span>
                </div>
                <div className="w-full bg-dark-border rounded-full h-3">
                  <div className="bg-danger h-3 rounded-full" style={{ width: '75%' }}></div>
                  <div className="bg-success h-3 rounded-full -mt-3 ml-[62.5%]" style={{ width: '12.5%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-dark-muted">Warehousing</span>
                  <span className="text-white">$12,800 → $11,200</span>
                </div>
                <div className="w-full bg-dark-border rounded-full h-3">
                  <div className="bg-danger h-3 rounded-full" style={{ width: '21%' }}></div>
                  <div className="bg-success h-3 rounded-full -mt-3 ml-[18.5%]" style={{ width: '2.5%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-dark-muted">Handling & Fees</span>
                  <span className="text-white">$8,400 → $7,900</span>
                </div>
                <div className="w-full bg-dark-border rounded-full h-3">
                  <div className="bg-danger h-3 rounded-full" style={{ width: '14%' }}></div>
                  <div className="bg-success h-3 rounded-full -mt-3 ml-[13%]" style={{ width: '1%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Savings by Category */}
          <div>
            <h3 className="text-lg font-medium text-white mb-4">Potential Savings by Category</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-dark-bg rounded-lg">
                <span className="text-dark-muted">Route Optimization</span>
                <span className="text-success font-semibold">$3,200</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-dark-bg rounded-lg">
                <span className="text-dark-muted">Carrier Negotiations</span>
                <span className="text-success font-semibold">$1,800</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-dark-bg rounded-lg">
                <span className="text-dark-muted">Mode Optimization</span>
                <span className="text-success font-semibold">$2,400</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-dark-bg rounded-lg">
                <span className="text-dark-muted">Load Efficiency</span>
                <span className="text-success font-semibold">$950</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Optimization Opportunities */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Optimization Opportunities</h2>
        
        {optimizations.map((opt) => (
          <div key={opt.id} className="card p-6">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">{opt.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(opt.status)}`}>
                    {opt.status.replace('-', ' ')}
                  </span>
                </div>
                
                <p className="text-dark-muted mb-4">{opt.description}</p>
                
                {opt.routes && (
                  <div className="mb-4">
                    <div className="text-sm text-dark-muted mb-2">Route Consolidation:</div>
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="text-white">{opt.routes.join(' + ')}</span>
                      <ArrowRight className="h-4 w-4 text-primary" />
                      <span className="text-success">{opt.newRoute}</span>
                    </div>
                  </div>
                )}
                
                {opt.details && (
                  <div className="text-sm text-dark-muted">{opt.details}</div>
                )}
              </div>
              
              <div className="lg:w-80">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success">${opt.savings.toLocaleString()}</div>
                    <div className="text-sm text-dark-muted">Monthly Savings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{opt.timeline}</div>
                    <div className="text-sm text-dark-muted">Implementation</div>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-muted">Impact:</span>
                    <span className={`font-medium ${getImpactColor(opt.impact)}`}>{opt.impact}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-muted">Effort:</span>
                    <span className="text-white">{opt.effort}</span>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <button className="btn-outline flex-1 text-sm py-2">View Details</button>
                  <button className="btn-primary flex-1 text-sm py-2">
                    {opt.status === 'recommended' ? 'Implement' : 'Update'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CostOptimization