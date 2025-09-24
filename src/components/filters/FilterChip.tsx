'use client'

interface FilterChipProps {
  questionId: string
  label: string
  value: string
  onRemove: (questionId: string, value: string) => void
}

export default function FilterChip({ questionId, label, value, onRemove }: FilterChipProps) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
      {label}
      <button
        onClick={() => onRemove(questionId, value)}
        className="ml-2 inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-green-200 focus:outline-none focus:bg-green-200"
        aria-label={`Remove ${label} filter`}
      >
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>
    </span>
  )
}
