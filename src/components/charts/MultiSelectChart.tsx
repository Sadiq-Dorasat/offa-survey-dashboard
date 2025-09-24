'use client'

import { ChartData } from '@/types/survey'

interface MultiSelectChartProps {
  data: ChartData[]
  title: string
  questionId: string
  onBarClick?: (label: string) => void
  minSampleSize?: number
}

const COLORS = [
  '#8B5CF6', // Purple
  '#10B981', // Green
  '#3B82F6', // Blue
  '#F59E0B', // Amber
  '#EF4444', // Red
  '#06B6D4', // Cyan
  '#84CC16', // Lime
  '#F97316', // Orange
]

export default function MultiSelectChart({ 
  data, 
  title, 
  onBarClick
}: MultiSelectChartProps) {
  const totalCount = data.reduce((sum, item) => sum + item.count, 0)

  const handleBarClick = (label: string) => {
    if (onBarClick) {
      onBarClick(label)
    }
  }

  // Find the maximum count for scaling
  const maxCount = Math.max(...data.map(item => item.count))

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 space-y-2 sm:space-y-0">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      
      <div className="space-y-4">
        <div className="text-sm text-gray-600 mb-4">
          {totalCount} out of {totalCount} answered
        </div>
        
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={item.label} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-900 truncate pr-2">{item.label}</span>
                <span className="text-sm font-medium text-purple-600 flex-shrink-0">{item.count}</span>
              </div>
              
              <div className="relative w-full h-6 bg-gray-100 rounded-sm overflow-hidden">
                <div
                  className="h-full rounded-sm transition-all duration-300 cursor-pointer hover:opacity-90"
                  style={{
                    width: `${(item.count / maxCount) * 100}%`,
                    backgroundColor: COLORS[index % COLORS.length]
                  }}
                  onClick={() => handleBarClick(item.label)}
                  role="button"
                  tabIndex={onBarClick ? 0 : -1}
                  onKeyDown={(e) => {
                    if (onBarClick && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault()
                      handleBarClick(item.label)
                    }
                  }}
                  aria-label={`${item.label}: ${item.count} responses`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
