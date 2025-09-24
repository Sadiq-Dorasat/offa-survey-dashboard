'use client'

import { useState } from 'react'
import { SurveyQuestion, FilterState } from '@/types/survey'
import FilterChip from '@/components/filters/FilterChip'
import FilterDrawer from '@/components/filters/FilterDrawer'

interface FilterBarProps {
  questions: SurveyQuestion[]
  filters: FilterState
  onFilterChange: (questionId: string, values: string[]) => void
  onClearAll: () => void
  onBarClick: (questionId: string, value: string) => void
}

export default function FilterBar({ 
  questions, 
  filters, 
  onFilterChange, 
  onClearAll
}: FilterBarProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const getFilterChips = () => {
    const chips: Array<{
      questionId: string
      questionText: string
      value: string
      label: string
    }> = []

    Object.entries(filters).forEach(([questionId, values]) => {
      if (values.length > 0) {
        const question = questions.find(q => q.id === questionId)
        if (question) {
          values.forEach(value => {
            const option = question.options?.find(opt => opt.value === value)
            chips.push({
              questionId,
              questionText: question.text,
              value,
              label: option?.label || value
            })
          })
        }
      }
    })

    return chips
  }

  const handleRemoveFilter = (questionId: string, value: string) => {
    const currentValues = filters[questionId] || []
    const newValues = currentValues.filter(v => v !== value)
    onFilterChange(questionId, newValues)
  }

  const activeFiltersCount = Object.values(filters).reduce((sum, values) => sum + values.length, 0)

  return (
    <>
      <div className="bg-gray-50 border-b px-4 py-3">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
              <span className="text-sm font-medium text-gray-700">Active Filters:</span>
              {activeFiltersCount === 0 ? (
                <span className="text-sm text-gray-500">None</span>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {getFilterChips().map((chip, index) => (
                    <FilterChip
                      key={`${chip.questionId}-${chip.value}-${index}`}
                      questionId={chip.questionId}
                      label={chip.label}
                      value={chip.value}
                      onRemove={handleRemoveFilter}
                    />
                  ))}
                </div>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              {activeFiltersCount > 0 && (
                <button
                  onClick={onClearAll}
                  className="text-sm text-gray-600 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded px-2 py-1"
                >
                  Clear all
                </button>
              )}
              <button
                onClick={() => setIsDrawerOpen(true)}
                className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span className="hidden sm:inline">Add Filters</span>
                <span className="sm:hidden">Filters</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <FilterDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        questions={questions}
        filters={filters}
        onFilterChange={onFilterChange}
        onClearAll={onClearAll}
      />
    </>
  )
}
