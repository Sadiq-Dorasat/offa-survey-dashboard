# Offa Survey Dashboard

A password-protected, co-branded live dashboard for Offa to explore results from the Muslim Census survey on perceptions of Islamic alternatives to mortgages.

## Features

- **Password Protection**: Secure access with shared password authentication
- **Interactive Filtering**: Global multi-select filters that update every visual on the page
- **Multiple Chart Types**: 
  - Single-select questions: Horizontal bar charts
  - Multi-select questions: Unified bar charts
  - Likert/scale questions: Diverging stacked bars
- **Export Capabilities**: PNG export per chart, CSV export of filtered data
- **Responsive Design**: Works on desktop and mobile devices
- **URL State Management**: Shareable links that preserve filter state
- **Cell Suppression**: Hides percentages when sample size < 30

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Authentication

- **Password**: `offa2024`
- The dashboard is password-protected and not publicly indexed

## Data Structure

The dashboard expects CSV data with the following structure:

### Single-Select Questions
One column per question with coded values:
```csv
Q1,Q2,Q3
1,2,1
2,1,3
```

### Multi-Select Questions
One column per option with 1=selected, 0/blank=not selected:
```csv
Q4_Sharia,Q4_Interest,Q4_Reputation,Q4_Service
1,0,1,0
0,1,1,1
```

### Codebook Format
Questions are defined with:
- `id`: Column name in CSV
- `text`: Question text to display
- `type`: 'single-select', 'multi-select', 'likert', or 'scale'
- `options`: Array of {value, label} pairs
- `columns`: For multi-select questions, array of column names

## Adding Your CSV Data

To add your survey data:

1. **Prepare your CSV file** with the structure described above
2. **Update the sample data** in `src/app/page.tsx`:
   - Replace `SAMPLE_DATA` with your actual data
   - Update `SAMPLE_QUESTIONS` with your question definitions
   - Modify `QUESTION_SECTIONS` to organize your questions

3. **Example data structure**:
   ```typescript
   const SAMPLE_DATA: SurveyData[] = [
     { Q1: '1', Q2: '2', Q4_Sharia: '1', Q4_Interest: '0' },
     // ... more rows
   ]

   const SAMPLE_QUESTIONS: SurveyQuestion[] = [
     {
       id: 'Q1',
       text: 'What is your age group?',
       type: 'single-select',
       options: [
         { value: '1', label: '18-24' },
         { value: '2', label: '25-34' }
       ]
     }
   ]
   ```

## Usage

### Filtering
- Click "Add Filters" to open the filter drawer
- Select options from any question to filter the data
- Filters work with AND logic across questions, OR logic within questions
- Click on chart bars to add/remove filters
- Use "Clear all" to remove all filters

### Exporting
- **PNG Export**: Click "Export PNG" on any chart to download as image
- **CSV Export**: Click "Export CSV" to download filtered data

### Sharing
- Filter state is preserved in the URL
- Copy and share URLs to show specific filtered views

## Customization

### Styling
- Colors and branding can be customized in the component files
- Uses TailwindCSS for styling

### Authentication
- Change the password in `src/app/api/auth/route.ts`
- Update the `DASHBOARD_PASSWORD` constant

### Data Processing
- Modify `src/utils/dataProcessing.ts` for custom data processing logic
- Update chart components in `src/components/charts/` for different visualizations

## File Structure

```
src/
├── app/
│   ├── api/auth/route.ts          # Authentication API
│   ├── login/page.tsx             # Login page
│   ├── page.tsx                   # Main dashboard
│   └── layout.tsx                 # App layout
├── components/
│   ├── charts/
│   │   └── BaseChart.tsx          # Chart component
│   ├── filters/
│   │   ├── FilterChip.tsx         # Filter chip component
│   │   └── FilterDrawer.tsx       # Filter drawer component
│   ├── layout/
│   │   ├── Header.tsx             # Header component
│   │   ├── FilterBar.tsx          # Filter bar component
│   │   └── MetadataStrip.tsx      # Metadata display
│   └── questions/
│       └── QuestionCard.tsx       # Question card component
├── types/
│   └── survey.ts                  # TypeScript types
└── utils/
    ├── dataProcessing.ts          # Data processing utilities
    └── urlState.ts                # URL state management
```

## Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

3. Deploy to your preferred platform (Vercel, Netlify, etc.)

## Security Notes

- The dashboard uses basic password authentication
- For production, consider implementing more robust authentication
- Ensure your CSV data contains no PII (Personally Identifiable Information)
- The dashboard is not publicly indexed but should be deployed securely

## Support

For questions or issues, please contact the development team.