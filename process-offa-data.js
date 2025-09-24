const fs = require('fs');

// Load the raw collapsed data
const rawCollapsedData = JSON.parse(fs.readFileSync('offa_survey_collapsed.json', 'utf8'));
const schema = JSON.parse(fs.readFileSync('offa_survey_schema.json', 'utf8'));

// Convert the raw data to dashboard format
function convertToProcessedData(rawData) {
  return rawData.map(row => {
    const processedRow = {};
    
    // Handle single-select questions (Q1-Q6, Q8-Q10, Q13-Q14, Q17, Q20-Q24)
    Object.keys(row).forEach(key => {
      if (key.startsWith('Q') && !Array.isArray(row[key])) {
        // Map text values to codes for dashboard compatibility
        const value = row[key];
        if (value && value !== null) {
          processedRow[key] = mapValueToCode(key, value);
        }
      }
    });
    
    return processedRow;
  });
}

// Map text values to numeric codes for dashboard
function mapValueToCode(questionId, textValue) {
  const mappings = {
    'Q1': { // Gender
      'Male': 'Male',
      'Female': 'Female', 
      'Other': 'Other',
      'Prefer not to say': 'Prefer not to say'
    },
    'Q2': { // Age
      '18 - 28': '18 - 28',
      '29 - 44': '29 - 44',
      '45 - 59': '45 - 59',
      '60 or above': '60 or above',
      'Prefer not to say': 'Prefer not to say'
    },
    'Q3': { // Region
      'London': 'London',
      'South East': 'South East',
      'South West': 'South West',
      'East of England': 'East of England',
      'West Midlands': 'West Midlands',
      'East Midlands': 'East Midlands',
      'Yorkshire & Humber': 'Yorkshire & Humber',
      'North West': 'North West',
      'North East': 'North East',
      'Scotland': 'Scotland',
      'Wales': 'Wales',
      'Northern Ireland': 'Northern Ireland',
      'Prefer not to say': 'Prefer not to say'
    },
    'Q4': { // Housing status
      'I own a home with a mortgage / HPP': 'I own a home with a mortgage / HPP',
      'I own a home outright': 'I own a home outright',
      'I rent': 'I rent',
      'I live with family': 'I live with family',
      'Other': 'Other',
      'Prefer not to say': 'Prefer not to say'
    },
    'Q5': { // Importance of ethical alignment
      'Extremely important': 'Extremely important',
      'Very important': 'Very important',
      'Somewhat important': 'Somewhat important',
      'Not very important': 'Not very important',
      'Not important at all': 'Not important at all'
    },
    'Q6': { // Used Islamic finance before
      'Yes, currently using': 'Yes, currently using',
      'Yes, used in the past': 'Yes, used in the past',
      'No': 'No'
    },
    'Q8': { // Overall experience rating
      'Excellent': 'Excellent',
      'Somewhat positive': 'Somewhat positive',
      'Neutral': 'Neutral',
      'Somewhat negative': 'Somewhat negative',
      'Very poor': 'Very poor'
    },
    'Q9': { // Decision time
      '1 – 7 days': '1 – 7 days',
      '8 – 14 days': '8 – 14 days',
      '15 – 31 days': '15 – 31 days',
      '1 – 2 months': '1 – 2 months',
      '2 – 3 months': '2 – 3 months',
      'More than 3 months': 'More than 3 months'
    },
    'Q13': { // Used conventional mortgage
      'Yes, currently using': 'Yes, currently using',
      'Yes, used in past': 'Yes, used in past',
      'No': 'No'
    },
    'Q14': { // Considered Islamic alternatives
      'Yes': 'Yes',
      'No': 'No'
    },
    'Q17': { // Would consider Islamic finance in future
      'Yes': 'Yes',
      'No': 'No',
      'Not sure': 'Not sure'
    },
    'Q20': { // Struggled to find Islamic products
      'Yes': 'Yes',
      'No': 'No',
      'Not sure': 'Not sure'
    },
    'Q21': { // Feel restricted by religious beliefs
      'Yes': 'Yes',
      'No': 'No',
      'Not sure': 'Not sure'
    },
    'Q22': { // Main motivation for home ownership
      'To provide a stable home for my family': 'To provide a stable home for my family',
      'To build generational wealth': 'To build generational wealth',
      'For investment / rental income': 'For investment / rental income',
      'I do not want to own a home': 'I do not want to own a home'
    },
    'Q23': { // Looking to buy in next 5 years
      'Yes': 'Yes',
      'No': 'No',
      'Not sure': 'Not sure'
    },
    'Q24': { // Interest in using HPP
      'Yes': 'Yes',
      'No': 'No',
      'Not sure': 'Not sure'
    }
  };
  
  return mappings[questionId]?.[textValue] || textValue;
}

// Process the data
const processedData = convertToProcessedData(rawCollapsedData);

// Write the processed data
fs.writeFileSync('offa-processed-data.json', JSON.stringify(processedData, null, 2));

console.log(`Processed ${processedData.length} survey responses`);
console.log('Sample processed row:', JSON.stringify(processedData[0], null, 2));
console.log('Data written to offa-processed-data.json');
