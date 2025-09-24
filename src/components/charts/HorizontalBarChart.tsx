'use client'

import { ChartData } from '@/types/survey'

interface HorizontalBarChartProps {
  data: ChartData[]
  title: string
  questionId: string
  onBarClick?: (label: string) => void
  minSampleSize?: number
}

const COLORS = [
  '#10B981', // Green
  '#3B82F6', // Blue
  '#8B5CF6', // Purple
  '#F59E0B', // Amber
  '#EF4444', // Red
  '#06B6D4', // Cyan
  '#84CC16', // Lime
  '#F97316', // Orange
]

export default function HorizontalBarChart({ 
  data, 
  title, 
  onBarClick
}: HorizontalBarChartProps) {
  const totalCount = data.reduce((sum, item) => sum + item.count, 0)

  const handleBarClick = (label: string) => {
    if (onBarClick) {
      onBarClick(label)
    }
  }

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 space-y-2 sm:space-y-0">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      
      <div className="space-y-4">
        <div className="text-sm text-gray-600 mb-4">
          {totalCount} out of {totalCount} answered
        </div>
        
        {data.map((item, index) => (
          <div key={item.label} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-900">{item.label}</span>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span>{item.count} resp.</span>
                <span className="font-medium">{item.percentage.toFixed(1)}%</span>
              </div>
            </div>
            
            <div 
              className="relative w-full h-6 bg-gray-100 rounded-sm overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => handleBarClick(item.label)}
              role="button"
              tabIndex={onBarClick ? 0 : -1}
              onKeyDown={(e) => {
                if (onBarClick && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault()
                  handleBarClick(item.label)
                }
              }}
              aria-label={`${item.label}: ${item.percentage.toFixed(1)}% (${item.count} responses)`}
            >
              <div
                className="h-full rounded-sm transition-all duration-300"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: COLORS[index % COLORS.length]
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
