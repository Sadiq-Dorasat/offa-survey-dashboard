import { FilterState } from '@/types/survey'

export function encodeFiltersToURL(filters: FilterState): string {
  const params = new URLSearchParams()
  
  Object.entries(filters).forEach(([questionId, values]) => {
    if (values.length > 0) {
      // Use a pipe separator instead of comma to avoid conflicts with values containing commas
      params.set(questionId, values.join('|'))
    }
  })
  
  return params.toString()
}

export function decodeFiltersFromURL(searchParams: URLSearchParams): FilterState {
  const filters: FilterState = {}
  
  searchParams.forEach((value, key) => {
    if (value) {
      // Use pipe separator to split values, avoiding conflicts with commas in values
      filters[key] = value.split('|').filter(Boolean)
    }
  })
  
  return filters
}

export function updateURL(filters: FilterState) {
  const queryString = encodeFiltersToURL(filters)
  const newURL = queryString 
    ? `${window.location.pathname}?${queryString}`
    : window.location.pathname
  
  window.history.replaceState({}, '', newURL)
}
