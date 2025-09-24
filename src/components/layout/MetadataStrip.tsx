'use client'

import { SurveyMetadata } from '@/types/survey'

interface MetadataStripProps {
  metadata: SurveyMetadata
}

export default function MetadataStrip({ metadata }: MetadataStripProps) {
  const activeFiltersCount = Object.values(metadata.activeFilters).reduce(
    (sum, values) => sum + values.length, 
    0
  )

  return (
    <div className="bg-gray-50 border-b px-4 py-2">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between text-sm text-gray-600">
          <div className="flex flex-wrap items-center space-x-4">
            <span>
              <span className="font-medium">Total N:</span> {metadata.totalN.toLocaleString()}
            </span>
            <span>
              <span className="font-medium">Filtered N:</span> {metadata.filteredN.toLocaleString()}
            </span>
            <span>
              <span className="font-medium">Fieldwork:</span> {metadata.fieldworkStart} - {metadata.fieldworkEnd}
            </span>
          </div>
          
          {activeFiltersCount > 0 && (
            <div className="text-green-600 font-medium">
              {activeFiltersCount} filter{activeFiltersCount !== 1 ? 's' : ''} active
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
