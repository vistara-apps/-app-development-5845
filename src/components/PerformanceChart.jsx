import React from 'react'
import { TrendingUp } from 'lucide-react'

const PerformanceChart = () => {
  const data = [
    { month: 'Jan', onTime: 92, cost: 85, satisfaction: 88 },
    { month: 'Feb', onTime: 94, cost: 87, satisfaction: 90 },
    { month: 'Mar', onTime: 91, cost: 89, satisfaction: 87 },
    { month: 'Apr', onTime: 96, cost: 92, satisfaction: 94 },
    { month: 'May', onTime: 93, cost: 88, satisfaction: 91 },
    { month: 'Jun', onTime: 95, cost: 94, satisfaction: 93 }
  ]

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Performance Trends</h2>
        <TrendingUp className="h-5 w-5 text-success" />
      </div>

      {/* Chart Area */}
      <div className="relative h-64 mb-6">
        <div className="absolute inset-0 flex items-end justify-between space-x-2">
          {data.map((item, index) => (
            <div key={index} className="flex-1 flex flex-col items-center space-y-2">
              {/* Bars */}
              <div className="w-full flex justify-center space-x-1">
                <div 
                  className="w-3 bg-primary rounded-t"
                  style={{ height: `${item.onTime * 2}px` }}
                  title={`On-Time: ${item.onTime}%`}
                ></div>
                <div 
                  className="w-3 bg-secondary rounded-t"
                  style={{ height: `${item.cost * 2}px` }}
                  title={`Cost Efficiency: ${item.cost}%`}
                ></div>
                <div 
                  className="w-3 bg-success rounded-t"
                  style={{ height: `${item.satisfaction * 2}px` }}
                  title={`Satisfaction: ${item.satisfaction}%`}
                ></div>
              </div>
              <span className="text-xs text-dark-muted">{item.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-primary rounded"></div>
          <span className="text-dark-muted">On-Time Delivery</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-secondary rounded"></div>
          <span className="text-dark-muted">Cost Efficiency</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-success rounded"></div>
          <span className="text-dark-muted">Customer Satisfaction</span>
        </div>
      </div>
    </div>
  )
}

export default PerformanceChart