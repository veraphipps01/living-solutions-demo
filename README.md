# Living Solutions Matching Demo

A demonstration website that showcases the Living Solutions Network platform by allowing companies and municipalities to answer targeted questions and receive personalized living solution recommendations with connections to appropriate solution providers.

## Features

- **Interactive Assessment**: 5-question diagnostic tool tailored to organization type
- **Personalized Recommendations**: AI-powered solution matching based on responses
- **Solution Provider Network**: Connect with verified living solution providers
- **Lead Capture**: Contact form for follow-up and provider connections
- **Modern UI/UX**: Clean, responsive design with smooth animations
- **Mobile-First**: Optimized for all device sizes

## Technology Stack

- **Frontend**: React.js with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Form Handling**: React Hook Form with validation
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx
│   ├── ProgressBar.tsx
│   ├── QuestionCard.tsx
│   ├── SolutionCard.tsx
│   └── ContactForm.tsx
├── pages/              # Main application pages
│   ├── LandingPage.tsx
│   ├── AssessmentPage.tsx
│   └── ResultsPage.tsx
├── contexts/           # React context providers
│   └── AssessmentContext.tsx
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions and data
│   ├── questions.ts
│   └── solutionMatching.ts
└── hooks/              # Custom React hooks
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd green-solutions-demo/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

## Assessment Flow

1. **Landing Page**: Users select their organization type (Company/Municipality)
2. **Assessment**: 5 targeted questions based on organization type
3. **Results**: Personalized solution recommendations with match scores
4. **Contact**: Lead capture form for provider connections

## Solution Matching Algorithm

The system uses a sophisticated matching algorithm that considers:

- **Organization Type Alignment** (20%): Company vs Municipality specific solutions
- **Challenge Alignment** (40%): Primary sustainability challenge matching
- **Implementation Capacity** (25%): Preferred implementation approach
- **Budget Alignment** (15%): Budget situation and cost ranges

## Solution Categories

- **Waste Management**: Organic waste processing, metal recovery, chemical treatment
- **Energy Efficiency**: LED retrofits, HVAC optimization, smart controls
- **Renewable Energy**: Solar installations, wind turbines, biomass systems
- **Water Management**: Treatment systems, efficiency improvements
- **Building Efficiency**: Retrofits, automation, monitoring systems

## Customization

### Adding New Questions

Edit `src/utils/questions.ts` to add new assessment questions:

```typescript
{
  id: 'new_question',
  text: 'Your question text?',
  type: 'multiple_choice',
  options: [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' }
  ],
  conditional: { field: 'organizationType', value: 'company' }
}
```

### Adding New Solutions

Edit `src/utils/solutionMatching.ts` to add new solutions to the database:

```typescript
{
  id: 'new_solution',
  name: 'Solution Name',
  description: 'Solution description',
  category: 'Category',
  roiMonths: '12-18',
  costRange: '$50K-$200K',
  implementationComplexity: 'medium',
  providers: ['Provider Name'],
  matchScore: 85,
  benefits: ['Benefit 1', 'Benefit 2']
}
```

### Styling Customization

The project uses Tailwind CSS with a custom green color scheme. Modify `tailwind.config.js` to change colors, fonts, or add custom utilities.

## Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel --prod
```

### Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `build` folder to Netlify

## Environment Variables

Create a `.env` file for environment-specific configuration:

```env
REACT_APP_API_URL=your_api_url
REACT_APP_ANALYTICS_ID=your_analytics_id
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the development team or create an issue in the repository.
