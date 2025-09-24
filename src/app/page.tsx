'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Header from '@/components/layout/Header'
import FilterBar from '@/components/layout/FilterBar'
import MetadataStrip from '@/components/layout/MetadataStrip'
import QuestionCard from '@/components/questions/QuestionCard'
import { SurveyData, SurveyQuestion, FilterState, SurveyMetadata, QuestionSection } from '@/types/survey'
import { getFilteredCount } from '@/utils/dataProcessing'
import { decodeFiltersFromURL, updateURL } from '@/utils/urlState'

// OFFA Survey Data - Real survey responses
// Note: In production, this would be loaded from an API
// For now, we'll use the processed data directly

async function loadOffaData(): Promise<SurveyData[]> {
  try {
    const response = await fetch('/offa-processed-data.json')
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Failed to load OFFA data:', error)
    return SAMPLE_DATA // Fallback to sample data
  }
}

// Fallback sample data for development
const SAMPLE_DATA: SurveyData[] = [
  { Q1: '2', Q2: '2', Q3: '1', Q4: '3', Q5: '1', Q6: '1', Q7_Religious: '1', Q7_Ethical: '1', Q7_Transparency: '0', Q7_Community: '1', Q7_Values: '1', Q7_Other: '0', Q8: '2', Q9: '3', Q10: '2', Q11_Availability: '0', Q11_Process: '1', Q11_Information: '0', Q11_Providers: '1', Q11_Cost: '0', Q11_Time: '1', Q11_Support: '0', Q11_Other: '0', Q12_Transparency: '0', Q12_Process: '1', Q12_Information: '0', Q12_Support: '1', Q12_Cost: '0', Q12_Availability: '1', Q12_Other: '0', Q13: '3', Q14: '4', Q15_Availability: '0', Q15_Cost: '0', Q15_Process: '0', Q15_Information: '0', Q15_Providers: '0', Q15_Time: '0', Q15_Support: '0', Q15_Other: '0', Q16_Comfortable: '0', Q16_Uncomfortable: '0', Q17: '1', Q18_Information: '0', Q18_Cost: '1', Q18_Process: '0', Q18_Providers: '1', Q18_Support: '0', Q18_Availability: '1', Q18_Other: '0', Q19_Reliable: '1', Q19_Expensive: '0', Q19_Complex: '0', Q19_Transparent: '1', Q19_Limited: '1', Q19_Growing: '1', Q19_Other: '0', Q20: '2', Q21: '2', Q22: '2', Q23: '1', Q24: '1', Q25: 'user1@example.com' },
  { Q1: '1', Q2: '3', Q3: '2', Q4: '1', Q5: '2', Q6: '2', Q7_Religious: '1', Q7_Ethical: '0', Q7_Transparency: '1', Q7_Community: '0', Q7_Values: '1', Q7_Other: '0', Q8: '1', Q9: '2', Q10: '1', Q11_Availability: '1', Q11_Process: '0', Q11_Information: '1', Q11_Providers: '0', Q11_Cost: '1', Q11_Time: '0', Q11_Support: '1', Q11_Other: '0', Q12_Transparency: '1', Q12_Process: '0', Q12_Information: '1', Q12_Support: '0', Q12_Cost: '1', Q12_Availability: '0', Q12_Other: '0', Q13: '1', Q14: '1', Q15_Availability: '1', Q15_Cost: '1', Q15_Process: '0', Q15_Information: '0', Q15_Providers: '0', Q15_Time: '0', Q15_Support: '0', Q15_Other: '0', Q16_Comfortable: '1', Q16_Uncomfortable: '0', Q17: '2', Q18_Information: '1', Q18_Cost: '0', Q18_Process: '1', Q18_Providers: '0', Q18_Support: '1', Q18_Availability: '0', Q18_Other: '0', Q19_Reliable: '0', Q19_Expensive: '1', Q19_Complex: '1', Q19_Transparent: '0', Q19_Limited: '1', Q19_Growing: '0', Q19_Other: '0', Q20: '1', Q21: '1', Q22: '1', Q23: '2', Q24: '2', Q25: 'user2@example.com' },
  { Q1: '2', Q2: '4', Q3: '3', Q4: '2', Q5: '1', Q6: '3', Q7_Religious: '0', Q7_Ethical: '0', Q7_Transparency: '0', Q7_Community: '0', Q7_Values: '0', Q7_Other: '0', Q8: '5', Q9: '6', Q10: '5', Q11_Availability: '0', Q11_Process: '0', Q11_Information: '0', Q11_Providers: '0', Q11_Cost: '0', Q11_Time: '0', Q11_Support: '0', Q11_Other: '0', Q12_Transparency: '0', Q12_Process: '0', Q12_Information: '0', Q12_Support: '0', Q12_Cost: '0', Q12_Availability: '0', Q12_Other: '0', Q13: '1', Q14: '2', Q15_Availability: '1', Q15_Cost: '1', Q15_Process: '1', Q15_Information: '1', Q15_Providers: '1', Q15_Time: '1', Q15_Support: '1', Q15_Other: '0', Q16_Comfortable: '0', Q16_Uncomfortable: '1', Q17: '4', Q18_Information: '1', Q18_Cost: '1', Q18_Process: '1', Q18_Providers: '1', Q18_Support: '1', Q18_Availability: '1', Q18_Other: '0', Q19_Reliable: '0', Q19_Expensive: '1', Q19_Complex: '1', Q19_Transparent: '0', Q19_Limited: '1', Q19_Growing: '0', Q19_Other: '0', Q20: '1', Q21: '1', Q22: '3', Q23: '3', Q24: '4', Q25: '' },
  { Q1: '1', Q2: '2', Q3: '1', Q4: '3', Q5: '1', Q6: '1', Q7_Religious: '1', Q7_Ethical: '1', Q7_Transparency: '1', Q7_Community: '1', Q7_Values: '1', Q7_Other: '0', Q8: '1', Q9: '1', Q10: '1', Q11_Availability: '0', Q11_Process: '0', Q11_Information: '0', Q11_Providers: '0', Q11_Cost: '0', Q11_Time: '0', Q11_Support: '0', Q11_Other: '0', Q12_Transparency: '0', Q12_Process: '0', Q12_Information: '0', Q12_Support: '0', Q12_Cost: '0', Q12_Availability: '0', Q12_Other: '0', Q13: '3', Q14: '4', Q15_Availability: '0', Q15_Cost: '0', Q15_Process: '0', Q15_Information: '0', Q15_Providers: '0', Q15_Time: '0', Q15_Support: '0', Q15_Other: '0', Q16_Comfortable: '0', Q16_Uncomfortable: '0', Q17: '1', Q18_Information: '0', Q18_Cost: '0', Q18_Process: '0', Q18_Providers: '0', Q18_Support: '0', Q18_Availability: '0', Q18_Other: '0', Q19_Reliable: '1', Q19_Expensive: '0', Q19_Complex: '0', Q19_Transparent: '1', Q19_Limited: '0', Q19_Growing: '1', Q19_Other: '0', Q20: '3', Q21: '3', Q22: '2', Q23: '1', Q24: '1', Q25: 'user4@example.com' },
  { Q1: '2', Q2: '3', Q3: '5', Q4: '1', Q5: '2', Q6: '2', Q7_Religious: '0', Q7_Ethical: '1', Q7_Transparency: '0', Q7_Community: '1', Q7_Values: '0', Q7_Other: '0', Q8: '2', Q9: '4', Q10: '3', Q11_Availability: '1', Q11_Process: '1', Q11_Information: '0', Q11_Providers: '1', Q11_Cost: '0', Q11_Time: '1', Q11_Support: '0', Q11_Other: '0', Q12_Transparency: '1', Q12_Process: '1', Q12_Information: '0', Q12_Support: '1', Q12_Cost: '0', Q12_Availability: '1', Q12_Other: '0', Q13: '2', Q14: '1', Q15_Availability: '0', Q15_Cost: '0', Q15_Process: '0', Q15_Information: '0', Q15_Providers: '0', Q15_Time: '0', Q15_Support: '0', Q15_Other: '0', Q16_Comfortable: '1', Q16_Uncomfortable: '0', Q17: '2', Q18_Information: '0', Q18_Cost: '1', Q18_Process: '0', Q18_Providers: '1', Q18_Support: '0', Q18_Availability: '1', Q18_Other: '0', Q19_Reliable: '1', Q19_Expensive: '1', Q19_Complex: '0', Q19_Transparent: '1', Q19_Limited: '1', Q19_Growing: '1', Q19_Other: '0', Q20: '2', Q21: '2', Q22: '1', Q23: '2', Q24: '2', Q25: 'user5@example.com' }
]

// OFFA Questions Configuration
const OFFA_QUESTIONS: SurveyQuestion[] = [
  {
    id: 'Q1',
    text: 'What is your gender?',
    type: 'single-select',
    options: [
      { value: 'Male', label: 'Male' },
      { value: 'Female', label: 'Female' },
      { value: 'Other', label: 'Other' },
      { value: 'Prefer not to say', label: 'Prefer not to say' }
    ]
  },
  {
    id: 'Q2',
    text: 'How old are you?',
    type: 'single-select',
    options: [
      { value: '18 - 28', label: '18 - 28' },
      { value: '29 - 44', label: '29 - 44' },
      { value: '45 - 59', label: '45 - 59' },
      { value: '60 or above', label: '60 or above' },
      { value: 'Prefer not to say', label: 'Prefer not to say' }
    ]
  },
  {
    id: 'Q3',
    text: 'Which region of the UK do you live in?',
    type: 'single-select',
    options: [
      { value: 'London', label: 'London' },
      { value: 'South East', label: 'South East' },
      { value: 'South West', label: 'South West' },
      { value: 'East of England', label: 'East of England' },
      { value: 'West Midlands', label: 'West Midlands' },
      { value: 'East Midlands', label: 'East Midlands' },
      { value: 'Yorkshire & Humber', label: 'Yorkshire & Humber' },
      { value: 'North West', label: 'North West' },
      { value: 'North East', label: 'North East' },
      { value: 'Scotland', label: 'Scotland' },
      { value: 'Wales', label: 'Wales' },
      { value: 'Northern Ireland', label: 'Northern Ireland' },
      { value: 'Prefer not to say', label: 'Prefer not to say' }
    ]
  },
  {
    id: 'Q4',
    text: 'Which of the following best describes your current housing status?',
    type: 'single-select',
    options: [
      { value: 'I own a home with a mortgage / HPP', label: 'I own a home with a mortgage / HPP' },
      { value: 'I own a home outright', label: 'I own a home outright' },
      { value: 'I rent', label: 'I rent' },
      { value: 'I live with family', label: 'I live with family' },
      { value: 'Other', label: 'Other' },
      { value: 'Prefer not to say', label: 'Prefer not to say' }
    ]
  },
  {
    id: 'Q5',
    text: 'How important is it to you that your financial products (e.g., mortgages, pensions, savings) align with your ethical or religious beliefs?',
    type: 'single-select',
    options: [
      { value: 'Extremely important', label: 'Extremely important' },
      { value: 'Very important', label: 'Very important' },
      { value: 'Somewhat important', label: 'Somewhat important' },
      { value: 'Not very important', label: 'Not very important' },
      { value: 'Not important at all', label: 'Not important at all' }
    ]
  },
  {
    id: 'Q6',
    text: 'Have you ever used an Islamic home finance product (e.g. \'Home Purchase Plan\' / Sharia-compliant mortgage)?',
    type: 'single-select',
    options: [
      { value: 'Yes, currently using', label: 'Yes, currently using' },
      { value: 'Yes, used in the past', label: 'Yes, used in the past' },
      { value: 'No', label: 'No' }
    ]
  },
  {
    id: 'Q8',
    text: 'How would you rate your overall experience with Islamic home finance providers?',
    type: 'single-select',
    options: [
      { value: 'Excellent', label: 'Excellent' },
      { value: 'Somewhat positive', label: 'Somewhat positive' },
      { value: 'Neutral', label: 'Neutral' },
      { value: 'Somewhat negative', label: 'Somewhat negative' },
      { value: 'Very poor', label: 'Very poor' }
    ]
  },
  {
    id: 'Q9',
    text: 'How long did you have to wait for a property finance decision after you applied?',
    type: 'single-select',
    options: [
      { value: '1 – 7 days', label: '1 – 7 days' },
      { value: '8 – 14 days', label: '8 – 14 days' },
      { value: '15 – 31 days', label: '15 – 31 days' },
      { value: '1 – 2 months', label: '1 – 2 months' },
      { value: '2 – 3 months', label: '2 – 3 months' },
      { value: 'More than 3 months', label: 'More than 3 months' }
    ]
  },
  {
    id: 'Q13',
    text: 'Have you ever used a conventional (non-Halal) mortgage?',
    type: 'single-select',
    options: [
      { value: 'Yes, currently using', label: 'Yes, currently using' },
      { value: 'Yes, used in past', label: 'Yes, used in past' },
      { value: 'No', label: 'No' }
    ]
  },
  {
    id: 'Q14',
    text: 'Did you consider Islamic finance alternatives before choosing your conventional mortgage?',
    type: 'single-select',
    options: [
      { value: 'Yes', label: 'Yes' },
      { value: 'No', label: 'No' }
    ]
  },
  {
    id: 'Q17',
    text: 'Would you consider using an Islamic home finance product in the future?',
    type: 'single-select',
    options: [
      { value: 'Yes', label: 'Yes' },
      { value: 'No', label: 'No' },
      { value: 'Not sure', label: 'Not sure' }
    ]
  },
  {
    id: 'Q20',
    text: 'Have you ever struggled to find financial products that meet your Islamic values?',
    type: 'single-select',
    options: [
      { value: 'Yes', label: 'Yes' },
      { value: 'No', label: 'No' },
      { value: 'Not sure', label: 'Not sure' }
    ]
  },
  {
    id: 'Q21',
    text: 'Do you feel that your financial choices are restricted due to your religious beliefs?',
    type: 'single-select',
    options: [
      { value: 'Yes', label: 'Yes' },
      { value: 'No', label: 'No' },
      { value: 'Not sure', label: 'Not sure' }
    ]
  },
  {
    id: 'Q22',
    text: 'What is your main motivation for wanting to own a home?',
    type: 'single-select',
    options: [
      { value: 'To provide a stable home for my family', label: 'To provide a stable home for my family' },
      { value: 'To build generational wealth', label: 'To build generational wealth' },
      { value: 'For investment / rental income', label: 'For investment / rental income' },
      { value: 'I do not want to own a home', label: 'I do not want to own a home' }
    ]
  },
  {
    id: 'Q23',
    text: 'Are you looking to buy a property in the next 5 years?',
    type: 'single-select',
    options: [
      { value: 'Yes', label: 'Yes' },
      { value: 'No', label: 'No' },
      { value: 'Not sure', label: 'Not sure' }
    ]
  },
  {
    id: 'Q24',
    text: 'Would you be interested in using a HPP to buy the property?',
    type: 'single-select',
    options: [
      { value: 'Yes', label: 'Yes' },
      { value: 'No', label: 'No' },
      { value: 'Not sure', label: 'Not sure' }
    ]
  },
  // Multi-select questions
  {
    id: 'Q7',
    text: 'Why did you choose an Islamic home finance product over a conventional mortgage?',
    type: 'multi-select',
    options: [
      { value: 'Religious beliefs / ethical values', label: 'Religious beliefs / ethical values' },
      { value: 'Avoiding interest (riba)', label: 'Avoiding interest (riba)' },
      { value: 'Transparency in transactions', label: 'Transparency in transactions' },
      { value: 'Supporting Muslim community', label: 'Supporting Muslim community' },
      { value: 'Alignment with personal values', label: 'Alignment with personal values' },
      { value: 'Other reasons', label: 'Other reasons' }
    ]
  },
  {
    id: 'Q11',
    text: 'What specific challenges did you face during your Islamic home finance journey?',
    type: 'multi-select',
    options: [
      { value: 'Long decision times', label: 'Long decision times' },
      { value: 'High costs', label: 'High costs' },
      { value: 'Hard to find providers', label: 'Hard to find providers' },
      { value: 'Too much paperwork/documents required', label: 'Too much paperwork/documents required' },
      { value: 'Lack of transparency', label: 'Lack of transparency' },
      { value: 'Poor customer service', label: 'Poor customer service' },
      { value: 'Not enough options', label: 'Not enough options' },
      { value: 'Other challenges', label: 'Other challenges' }
    ]
  },
  {
    id: 'Q12',
    text: 'What could be improved about Islamic home finance products or providers?',
    type: 'multi-select',
    options: [
      { value: 'Faster application decisions', label: 'Faster application decisions' },
      { value: 'Lower costs', label: 'Lower costs' },
      { value: 'More providers to choose from', label: 'More providers to choose from' },
      { value: 'Clearer explanation of Sharia compliance', label: 'Clearer explanation of Sharia compliance' },
      { value: 'Improved customer service', label: 'Improved customer service' },
      { value: 'Better digital experience', label: 'Better digital experience' },
      { value: 'Other improvements', label: 'Other improvements' }
    ]
  },
  {
    id: 'Q15',
    text: 'What were the main reasons you chose not to use Islamic home finance?',
    type: 'multi-select',
    options: [
      { value: 'Too expensive', label: 'Too expensive' },
      { value: 'Not enough options', label: 'Not enough options' },
      { value: 'Didn\'t trust the providers', label: 'Didn\'t trust the providers' },
      { value: 'Not sure it\'s genuinely Sharia-compliant', label: 'Not sure it\'s genuinely Sharia-compliant' },
      { value: 'Too complex or slow', label: 'Too complex or slow' },
      { value: 'Not aware of it', label: 'Not aware of it' },
      { value: 'Already had a mortgage before learning about it', label: 'Already had a mortgage before learning about it' },
      { value: 'Other reasons', label: 'Other reasons' }
    ]
  },
  {
    id: 'Q16',
    text: 'How do you feel about having a conventional mortgage rather than a Sharia-compliant one?',
    type: 'multi-select',
    options: [
      { value: 'I feel unhappy or uneasy about it because of my faith', label: 'I feel unhappy or uneasy about it because of my faith' },
      { value: 'It is not an issue for me', label: 'It is not an issue for me' }
    ]
  },
  {
    id: 'Q18',
    text: 'What would further encourage you to consider Islamic home finance in the future?',
    type: 'multi-select',
    options: [
      { value: 'More competitive prices', label: 'More competitive prices' },
      { value: 'Trusted recommendation', label: 'Trusted recommendation' },
      { value: 'Greater confidence in Sharia compliance', label: 'Greater confidence in Sharia compliance' },
      { value: 'Improved reputation', label: 'Improved reputation' },
      { value: 'Easier access and application', label: 'Easier access and application' },
      { value: 'Ethical and values-aligned', label: 'Ethical and values-aligned' },
      { value: 'Other factors', label: 'Other factors' }
    ]
  },
  {
    id: 'Q19',
    text: 'Which of the following best describes your perception of Islamic home finance products in the UK?',
    type: 'multi-select',
    options: [
      { value: 'Too expensive', label: 'Too expensive' },
      { value: 'Not enough providers', label: 'Not enough providers' },
      { value: 'I\'m unsure what they offer', label: 'I\'m unsure what they offer' },
      { value: 'I\'m unsure how they are different to conventional', label: 'I\'m unsure how they are different to conventional' },
      { value: 'Old-fashioned and slow', label: 'Old-fashioned and slow' },
      { value: 'Halal', label: 'Halal' },
      { value: 'Don\'t believe it\'s halal', label: 'Don\'t believe it\'s halal' },
      { value: 'Other perceptions', label: 'Other perceptions' }
    ]
  }
]


const OFFA_QUESTION_SECTIONS: QuestionSection[] = [
  {
    id: 'demographics',
    title: 'Demographics',
    questions: OFFA_QUESTIONS.filter(q => ['Q1', 'Q2', 'Q3', 'Q4'].includes(q.id))
  },
  {
    id: 'values',
    title: 'Values & Beliefs',
    questions: OFFA_QUESTIONS.filter(q => ['Q5'].includes(q.id))
  },
  {
    id: 'islamic-experience',
    title: 'Islamic Finance Experience',
    questions: OFFA_QUESTIONS.filter(q => ['Q6', 'Q7', 'Q8', 'Q9', 'Q11', 'Q12'].includes(q.id))
  },
  {
    id: 'conventional-experience',
    title: 'Conventional Finance Experience',
    questions: OFFA_QUESTIONS.filter(q => ['Q13', 'Q14', 'Q15', 'Q16'].includes(q.id))
  },
  {
    id: 'future-intentions',
    title: 'Future Intentions',
    questions: OFFA_QUESTIONS.filter(q => ['Q17', 'Q18', 'Q19'].includes(q.id))
  },
  {
    id: 'challenges',
    title: 'Challenges & Perceptions',
    questions: OFFA_QUESTIONS.filter(q => ['Q20', 'Q21'].includes(q.id))
  },
  {
    id: 'home-ownership',
    title: 'Home Ownership Motivation',
    questions: OFFA_QUESTIONS.filter(q => ['Q22', 'Q23', 'Q24'].includes(q.id))
  }
]


function DashboardContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [data, setData] = useState<SurveyData[]>(SAMPLE_DATA)
  const [questions] = useState<SurveyQuestion[]>(OFFA_QUESTIONS)
  const [filters, setFilters] = useState<FilterState>({})
  const [isLoading, setIsLoading] = useState(true)
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set())

  useEffect(() => {
    // Load filters from URL on mount
    const urlFilters = decodeFiltersFromURL(searchParams)
    setFilters(urlFilters)
    
    // Load OFFA data
    loadOffaData().then(offaData => {
      console.log('Loaded OFFA data:', offaData.length, 'responses')
      console.log('Sample data:', offaData[0])
      setData(offaData)
      setIsLoading(false)
    }).catch(error => {
      console.error('Failed to load OFFA data:', error)
      setData(SAMPLE_DATA)
      setIsLoading(false)
    })
  }, [searchParams])

  const handleLogout = () => {
    document.cookie = 'offa-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
    router.push('/login')
  }

  const handleFilterChange = (questionId: string, values: string[]) => {
    const newFilters = {
      ...filters,
      [questionId]: values
    }
    setFilters(newFilters)
    updateURL(newFilters)
  }

  const handleClearAll = () => {
    setFilters({})
    updateURL({})
  }

  const handleBarClick = (questionId: string, value: string) => {
    const currentValues = filters[questionId] || []
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value]
    
    handleFilterChange(questionId, newValues)
  }

  const toggleSection = (sectionId: string) => {
    const newCollapsed = new Set(collapsedSections)
    if (newCollapsed.has(sectionId)) {
      newCollapsed.delete(sectionId)
    } else {
      newCollapsed.add(sectionId)
    }
    setCollapsedSections(newCollapsed)
  }


  const filteredCount = getFilteredCount(data, filters)
  const metadata: SurveyMetadata = {
    totalN: data.length,
    filteredN: filteredCount,
    fieldworkStart: '2025-08-05',
    fieldworkEnd: '2025-09-14',
    activeFilters: filters
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onLogout={handleLogout} />
      <MetadataStrip metadata={metadata} />
      <FilterBar
        questions={questions}
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearAll={handleClearAll}
        onBarClick={handleBarClick}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">OFFA Islamic Home Finance Survey Results</h1>
        </div>

        {/* Disclaimer */}
        <div className="mb-8 bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6">
          <h2 className="text-sm font-semibold text-blue-900 mb-2">Disclaimer</h2>
          <div className="text-sm text-blue-800">
            {/* Desktop version */}
            <div className="hidden sm:block">
              This dashboard presents results from a Muslim Census survey of 1,000 UK Muslims, commissioned by Offa. Responses were collected between 5th August 2025 and 14th September 2025 via an online questionnaire. The survey is representative of a diverse sample across age, gender, and region. With a sample size of 1,000, the margin of error is approximately ±3% at a 95% confidence level.
              <br /><br />
              For any further questions, please contact team@muslimcensus.co.uk.
            </div>
            {/* Mobile version */}
            <div className="sm:hidden">
              This dashboard presents results from a Muslim Census survey of 1,000 UK Muslims, commissioned by Offa. For any further questions, please contact team@muslimcensus.co.uk.
            </div>
          </div>
        </div>

        <div className="space-y-6 sm:space-y-8" role="main" aria-label="Survey results sections">
          {OFFA_QUESTION_SECTIONS.map((section) => {
            const isCollapsed = collapsedSections.has(section.id)
            return (
              <section key={section.id} className="bg-white rounded-lg shadow-sm border">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full px-4 sm:px-6 py-4 border-b text-left hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 rounded-t-lg"
                  aria-expanded={!isCollapsed}
                  aria-controls={`section-${section.id}`}
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">{section.title}</h2>
                    <svg
                      className={`w-5 h-5 text-gray-400 transform transition-transform ${
                        isCollapsed ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                {!isCollapsed && (
                  <div id={`section-${section.id}`} className="p-4 sm:p-6">
                    {section.questions.map((question) => {
                      const questionData = questions.find(q => q.id === question.id)
                      if (!questionData) return null
                      
                      return (
                        <QuestionCard
                          key={question.id}
                          question={questionData}
                          data={data}
                          filters={filters}
                          onBarClick={handleBarClick}
                        />
                      )
                    })}
                  </div>
                )}
              </section>
            )
          })}
        </div>
      </main>

    </div>
  )
}

export default function Dashboard() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  )
}
