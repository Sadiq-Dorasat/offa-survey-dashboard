'use client'

import { SurveyQuestion, ChartData, FilterState, SurveyData } from '@/types/survey'
import HorizontalBarChart from '@/components/charts/HorizontalBarChart'
import MultiSelectChart from '@/components/charts/MultiSelectChart'
import { processSingleSelectData, processMultiSelectData, processLikertData, processTextData } from '@/utils/dataProcessing'

interface QuestionCardProps {
  question: SurveyQuestion
  data: SurveyData[]
  filters: FilterState
  onBarClick: (questionId: string, value: string) => void
}

export default function QuestionCard({ question, data, filters, onBarClick }: QuestionCardProps) {
  const getChartData = (): ChartData[] => {
    switch (question.type) {
      case 'single-select':
        return processSingleSelectData(data, question, filters)
      case 'multi-select':
        return processMultiSelectData(data, question, filters)
      case 'likert':
      case 'scale':
        return processLikertData(data, question, filters)
      case 'text':
        return processTextData(data, question, filters)
      default:
        return []
    }
  }

  const chartData = getChartData()

  const handleBarClick = (label: string) => {
    // Text questions are not clickable
    if (question.type === 'text') return
    
    // Find the option value for the clicked label
    const option = question.options?.find(opt => opt.label === label)
    if (option) {
      onBarClick(question.id, option.value)
    }
  }

  return (
    <div className="mb-6">
      {question.type === 'multi-select' ? (
        <MultiSelectChart
          data={chartData}
          title={question.text}
          questionId={question.id}
          onBarClick={handleBarClick}
        />
      ) : (
        <HorizontalBarChart
          data={chartData}
          title={question.text}
          questionId={question.id}
          onBarClick={question.type === 'text' ? undefined : handleBarClick}
        />
      )}
    </div>
  )
}
