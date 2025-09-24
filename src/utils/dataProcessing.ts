import { SurveyData, SurveyQuestion, ChartData, FilterState } from '@/types/survey'

export function processSingleSelectData(
  data: SurveyData[],
  question: SurveyQuestion,
  filters: FilterState
): ChartData[] {
  const filteredData = applyFilters(data, filters)
  const questionData = filteredData.map(row => row[question.id] as string).filter(Boolean)
  
  console.log(`Processing ${question.id}:`, {
    totalData: data.length,
    filteredData: filteredData.length,
    questionData: questionData.length,
    sampleValues: questionData.slice(0, 5),
    questionOptions: question.options?.map(opt => opt.value)
  })
  
  const counts = questionData.reduce((acc, value) => {
    acc[value] = (acc[value] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const total = questionData.length
  
  const result = Object.entries(counts)
    .map(([label, count]) => ({
      label: question.options?.find(opt => opt.value === label)?.label || label,
      value: count,
      count,
      percentage: total > 0 ? (count / total) * 100 : 0
    }))
    .sort((a, b) => b.percentage - a.percentage)
    
  console.log(`Chart data for ${question.id}:`, result)
  return result
}

export function processMultiSelectData(
  data: SurveyData[],
  question: SurveyQuestion,
  filters: FilterState
): ChartData[] {
  const filteredData = applyFilters(data, filters)
  const total = filteredData.length
  
  console.log(`Processing multi-select ${question.id}:`, {
    totalData: data.length,
    filteredData: filteredData.length,
    questionOptions: question.options?.map(opt => opt.value)
  })
  
  // For the new format, we need to count how many times each option appears in the data
  const counts: Record<string, number> = {}
  
  // Initialize counts for all options
  question.options?.forEach(option => {
    counts[option.value] = 0
  })
  
  // Count occurrences of each option in the filtered data
  filteredData.forEach(row => {
    const rowValue = row[question.id]
    if (Array.isArray(rowValue)) {
      // If it's an array (from the collapsed data), count each item
      rowValue.forEach(value => {
        if (counts.hasOwnProperty(value)) {
          counts[value]++
        }
      })
    } else if (typeof rowValue === 'string' && rowValue.trim()) {
      // If it's a string, split by comma and count each part
      const values = rowValue.split(',').map(v => v.trim()).filter(Boolean)
      values.forEach(value => {
        if (counts.hasOwnProperty(value)) {
          counts[value]++
        }
      })
    }
  })

  const result = Object.entries(counts)
    .map(([value, count]) => {
      const option = question.options?.find(opt => opt.value === value)
      return {
        label: option?.label || value,
        value: count,
        count,
        percentage: total > 0 ? (count / total) * 100 : 0
      }
    })
    .filter(item => item.count > 0) // Only show options that were selected
    .sort((a, b) => b.count - a.count) // Sort by count descending
    
  console.log(`Multi-select chart data for ${question.id}:`, result)
  return result
}

export function processLikertData(
  data: SurveyData[],
  question: SurveyQuestion,
  filters: FilterState
): ChartData[] {
  const filteredData = applyFilters(data, filters)
  const questionData = filteredData.map(row => row[question.id] as string).filter(Boolean)
  
  const counts = questionData.reduce((acc, value) => {
    acc[value] = (acc[value] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const total = questionData.length
  
  // Order by likert scale (assuming 1-5 or similar)
  const orderedOptions = question.options?.sort((a, b) => {
    const aNum = parseInt(a.value)
    const bNum = parseInt(b.value)
    if (!isNaN(aNum) && !isNaN(bNum)) {
      return aNum - bNum
    }
    return a.label.localeCompare(b.label)
  }) || []

  return orderedOptions.map(option => {
    const count = counts[option.value] || 0
    return {
      label: option.label,
      value: count,
      count,
      percentage: total > 0 ? (count / total) * 100 : 0
    }
  })
}

export function processTextData(
  data: SurveyData[],
  question: SurveyQuestion,
  filters: FilterState
): ChartData[] {
  const filteredData = applyFilters(data, filters)
  const questionData = filteredData.map(row => row[question.id] as string).filter(Boolean)
  
  const total = filteredData.length
  const responsesWithText = questionData.length
  const noResponse = total - responsesWithText
  
  return [
    {
      label: 'Responses provided',
      value: responsesWithText,
      count: responsesWithText,
      percentage: total > 0 ? (responsesWithText / total) * 100 : 0
    },
    {
      label: 'No response',
      value: noResponse,
      count: noResponse,
      percentage: total > 0 ? (noResponse / total) * 100 : 0
    }
  ]
}

export function applyFilters(data: SurveyData[], filters: FilterState): SurveyData[] {
  return data.filter(row => {
    return Object.entries(filters).every(([questionId, selectedValues]) => {
      if (selectedValues.length === 0) return true
      
      const rowValue = row[questionId]
      return selectedValues.includes(String(rowValue))
    })
  })
}

export function getFilteredCount(data: SurveyData[], filters: FilterState): number {
  return applyFilters(data, filters).length
}

export function exportToCSV(data: SurveyData[], filename: string = 'survey-data.csv'): void {
  if (data.length === 0) return
  
  const headers = Object.keys(data[0])
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header]
        // Escape commas and quotes in CSV
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`
        }
        return value
      }).join(',')
    )
  ].join('\n')
  
  const blob = new Blob([csvContent], { type: 'text/csv' })
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(url)
}
