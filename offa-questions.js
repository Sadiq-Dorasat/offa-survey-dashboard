// OFFA Survey Questions Configuration
const OFFA_QUESTIONS = [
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
  }
];

const OFFA_QUESTION_SECTIONS = [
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
    questions: OFFA_QUESTIONS.filter(q => ['Q6', 'Q8', 'Q9'].includes(q.id))
  },
  {
    id: 'conventional-experience',
    title: 'Conventional Finance Experience',
    questions: OFFA_QUESTIONS.filter(q => ['Q13', 'Q14'].includes(q.id))
  },
  {
    id: 'future-intentions',
    title: 'Future Intentions',
    questions: OFFA_QUESTIONS.filter(q => ['Q17'].includes(q.id))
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
];

module.exports = { OFFA_QUESTIONS, OFFA_QUESTION_SECTIONS };
