import { Question } from '../types';

export const questions: Question[] = [
  {
    id: 'organization_profile',
    text: 'What best describes your organization?',
    type: 'multiple_choice',
    options: [
      { value: 'company_1-50', label: 'Manufacturing Company (1-50 employees)' },
      { value: 'company_51-500', label: 'Manufacturing Company (51-500 employees)' },
      { value: 'company_500+', label: 'Manufacturing Company (500+ employees)' },
      { value: 'municipality_<50K', label: 'Small Municipality (<50K population)' },
      { value: 'municipality_50K-500K', label: 'Medium Municipality (50K-500K population)' },
      { value: 'municipality_500K+', label: 'Large Municipality (500K+ population)' },
      { value: 'government', label: 'Government Agency/Institution' },
      { value: 'other', label: 'Other' },
    ],
  },
  {
    id: 'primary_challenge',
    text: 'What is your biggest sustainability challenge?',
    type: 'multiple_choice',
    options: [
      { value: 'waste_management', label: 'Waste management and disposal costs' },
      { value: 'energy_costs', label: 'High energy costs and consumption' },
      { value: 'regulatory_compliance', label: 'Regulatory compliance requirements' },
      { value: 'supply_chain', label: 'Supply chain sustainability' },
      { value: 'carbon_footprint', label: 'Carbon footprint reduction' },
      { value: 'water_usage', label: 'Water usage and treatment' },
      { value: 'transportation', label: 'Transportation and logistics' },
      { value: 'building_efficiency', label: 'Building efficiency and retrofits' },
    ],
  },
  {
    id: 'waste_stream',
    text: 'What type of waste does your operation generate most?',
    type: 'multiple_choice',
    conditional: { field: 'organizationType', value: 'company' },
    options: [
      { value: 'organic_waste', label: 'Organic waste (wood chips, food waste, agricultural)' },
      { value: 'metal_waste', label: 'Metal scraps and industrial waste' },
      { value: 'chemical_waste', label: 'Chemical/hazardous waste requiring treatment' },
      { value: 'packaging_waste', label: 'Packaging and plastic waste' },
      { value: 'mixed_waste', label: 'Mixed industrial waste' },
      { value: 'minimal_waste', label: 'Minimal waste generation' },
    ],
  },
  {
    id: 'energy_profile',
    text: 'What is your current energy situation?',
    type: 'multiple_choice',
    conditional: { field: 'organizationType', value: 'company' },
    options: [
      { value: 'high_electricity_costs', label: 'High electricity costs (>$10K/month)' },
      { value: 'fossil_fuel_reliant', label: 'Reliant on fossil fuels for heating/processing' },
      { value: 'renewable_interested', label: 'Interested in renewable energy installation' },
      { value: 'backup_power_needed', label: 'Need backup power solutions' },
      { value: 'efficiency_needed', label: 'Energy efficiency improvements needed' },
      { value: 'some_renewable', label: 'Already have some renewable energy' },
    ],
  },
  {
    id: 'implementation_capacity',
    text: 'What is your preferred implementation approach?',
    type: 'multiple_choice',
    conditional: { field: 'organizationType', value: 'company' },
    options: [
      { value: 'turnkey_solution', label: 'Full turnkey solution with financing' },
      { value: 'equipment_purchase', label: 'Equipment purchase with installation support' },
      { value: 'consulting_first', label: 'Consulting and planning services first' },
      { value: 'pilot_project', label: 'Pilot project to test feasibility' },
      { value: 'partnership', label: 'Partnership with service provider' },
      { value: 'diy_guidance', label: 'DIY with technical guidance' },
    ],
  },
  {
    id: 'municipal_focus',
    text: 'What area needs the most attention?',
    type: 'multiple_choice',
    conditional: { field: 'organizationType', value: 'municipality' },
    options: [
      { value: 'waste_collection', label: 'Waste collection and processing' },
      { value: 'building_efficiency', label: 'Public building energy efficiency' },
      { value: 'street_lighting', label: 'Street lighting and infrastructure' },
      { value: 'water_management', label: 'Water treatment and management' },
      { value: 'fleet_management', label: 'Transportation and fleet management' },
      { value: 'community_renewable', label: 'Community renewable energy programs' },
    ],
  },
  {
    id: 'budget_situation',
    text: 'What describes your budget situation?',
    type: 'multiple_choice',
    conditional: { field: 'organizationType', value: 'municipality' },
    options: [
      { value: 'limited_budget', label: 'Limited budget, need cost-saving solutions' },
      { value: 'capital_budget', label: 'Have capital budget for infrastructure' },
      { value: 'financing_interested', label: 'Interested in financing/leasing options' },
      { value: 'grant_funding', label: 'Grant funding available for projects' },
      { value: 'revenue_generating', label: 'Revenue-generating solutions preferred' },
      { value: 'pilot_budget', label: 'Pilot budget available for testing' },
    ],
  },
  {
    id: 'timeline',
    text: 'What is your implementation timeline?',
    type: 'multiple_choice',
    conditional: { field: 'organizationType', value: 'municipality' },
    options: [
      { value: 'immediate', label: 'Immediate need (within 3 months)' },
      { value: 'next_fiscal', label: 'Planning for next fiscal year (6-12 months)' },
      { value: 'long_term', label: 'Long-term planning (1-2 years)' },
      { value: 'exploring', label: 'Exploring options (no specific timeline)' },
      { value: 'funding_dependent', label: 'Dependent on funding approval' },
      { value: 'seasonal', label: 'Seasonal implementation preferred' },
    ],
  },
];

export function getQuestionsForOrganization(organizationType: string): Question[] {
  if (!organizationType) {
    // If no organization type is selected, return only the first question
    return [questions[0]];
  }
  
  return questions.filter(question => {
    // Always include the first question (organization_profile)
    if (question.id === 'organization_profile') return true;
    
    // For other questions, check if they match the organization type
    if (!question.conditional) return true;
    return question.conditional.field === 'organizationType' && 
           question.conditional.value === organizationType;
  });
}

export function getQuestionById(id: string): Question | undefined {
  return questions.find(question => question.id === id);
}
