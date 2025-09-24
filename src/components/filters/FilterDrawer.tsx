'use client'

import { useState } from 'react'
import { SurveyQuestion, FilterState } from '@/types/survey'

interface FilterDrawerProps {
  isOpen: boolean
  onClose: () => void
  questions: SurveyQuestion[]
  filters: FilterState
  onFilterChange: (questionId: string, values: string[]) => void
  onClearAll: () => void
}

export default function FilterDrawer({ 
  isOpen, 
  onClose, 
  questions, 
  filters, 
  onFilterChange, 
  onClearAll 
}: FilterDrawerProps) {
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set())

  const toggleQuestion = (questionId: string) => {
    const newExpanded = new Set(expandedQuestions)
    if (newExpanded.has(questionId)) {
      newExpanded.delete(questionId)
    } else {
      newExpanded.add(questionId)
    }
    setExpandedQuestions(newExpanded)
  }

  const handleOptionToggle = (questionId: string, optionValue: string) => {
    const currentValues = filters[questionId] || []
    const newValues = currentValues.includes(optionValue)
      ? currentValues.filter(v => v !== optionValue)
      : [...currentValues, optionValue]
    
    onFilterChange(questionId, newValues)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="filter-drawer-title">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="relative flex flex-col w-full h-full bg-white shadow-xl">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 id="filter-drawer-title" className="text-xl font-semibold text-gray-900">Add Filters</h2>
          <div className="flex space-x-2">
            <button
              onClick={onClearAll}
              className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded"
              aria-label="Clear all filters"
            >
              Clear All
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded"
              aria-label="Close filter drawer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-4">
            {questions.map((question) => (
              <div key={question.id} className="border rounded-lg">
                <button
                  onClick={() => toggleQuestion(question.id)}
                  className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 rounded"
                  aria-expanded={expandedQuestions.has(question.id)}
                  aria-controls={`question-${question.id}`}
                >
                  <span className="font-medium text-gray-900">{question.text}</span>
                  <svg
                    className={`w-5 h-5 text-gray-400 transform transition-transform ${
                      expandedQuestions.has(question.id) ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {expandedQuestions.has(question.id) && (
                  <div id={`question-${question.id}`} className="px-4 pb-4 border-t">
                    <div className="pt-3 space-y-2" role="group" aria-labelledby={`question-${question.id}-label`}>
                      {question.options?.map((option) => {
                        const isSelected = filters[question.id]?.includes(option.value) || false
                        return (
                          <label
                            key={option.value}
                            className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded"
                          >
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleOptionToggle(question.id, option.value)}
                              className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                              aria-describedby={`${option.value}-description`}
                            />
                            <span className="text-sm text-gray-700">{option.label}</span>
                            <span id={`${option.value}-description`} className="sr-only">
                              {isSelected ? 'Selected' : 'Not selected'} option for {question.text}
                            </span>
                          </label>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="border-t p-4 bg-gray-50">
          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Cancel
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
