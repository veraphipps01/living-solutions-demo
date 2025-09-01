export type OrganizationType = 'company' | 'municipality';

export type CompanySize = 
  | '1-50'
  | '51-500'
  | '500+';

export type MunicipalitySize = 
  | '<50K'
  | '50K-500K'
  | '500K+';

export type PrimaryChallenge = 
  | 'waste_management'
  | 'energy_costs'
  | 'regulatory_compliance'
  | 'supply_chain'
  | 'carbon_footprint'
  | 'water_usage'
  | 'transportation'
  | 'building_efficiency';

export type WasteType = 
  | 'organic_waste'
  | 'metal_waste'
  | 'chemical_waste'
  | 'packaging_waste'
  | 'mixed_waste'
  | 'minimal_waste';

export type EnergyProfile = 
  | 'high_electricity_costs'
  | 'fossil_fuel_reliant'
  | 'renewable_interested'
  | 'backup_power_needed'
  | 'efficiency_needed'
  | 'some_renewable';

export type ImplementationCapacity = 
  | 'turnkey_solution'
  | 'equipment_purchase'
  | 'consulting_first'
  | 'pilot_project'
  | 'partnership'
  | 'diy_guidance';

export type MunicipalFocus = 
  | 'waste_collection'
  | 'building_efficiency'
  | 'street_lighting'
  | 'water_management'
  | 'fleet_management'
  | 'community_renewable';

export type BudgetSituation = 
  | 'limited_budget'
  | 'capital_budget'
  | 'financing_interested'
  | 'grant_funding'
  | 'revenue_generating'
  | 'pilot_budget';

export type Timeline = 
  | 'immediate'
  | 'next_fiscal'
  | 'long_term'
  | 'exploring'
  | 'funding_dependent'
  | 'seasonal';

export interface AssessmentResponse {
  organizationType: OrganizationType;
  organizationSize: CompanySize | MunicipalitySize;
  primaryChallenge: PrimaryChallenge;
  wasteType?: WasteType;
  energyProfile?: EnergyProfile;
  implementationCapacity?: ImplementationCapacity;
  municipalFocus?: MunicipalFocus;
  budgetSituation?: BudgetSituation;
  timeline?: Timeline;
}

export interface Solution {
  id: string;
  name: string;
  description: string;
  category: string;
  roiMonths: string;
  costRange: string;
  implementationComplexity: 'low' | 'medium' | 'high';
  providers: string[];
  matchScore: number;
  benefits: string[];
}

export interface SolutionProvider {
  id: string;
  companyName: string;
  contactEmail: string;
  phone: string;
  specialties: string[];
  serviceAreas: string[];
  solutionTypes: string[];
  website: string;
  description: string;
  active: boolean;
}

export interface AssessmentSession {
  id: string;
  responses: AssessmentResponse;
  solutions: Solution[];
  providers: SolutionProvider[];
  createdAt: Date;
  completedAt?: Date;
}

export interface ContactInfo {
  name: string;
  email: string;
  phone?: string;
  organization: string;
  followUpRequested: boolean;
}

export interface Question {
  id: string;
  text: string;
  type: 'multiple_choice' | 'text' | 'select';
  options?: Array<{
    value: string;
    label: string;
    description?: string;
  }>;
  conditional?: {
    field: keyof AssessmentResponse;
    value: any;
  };
}

export interface AssessmentState {
  currentQuestion: number;
  responses: Partial<AssessmentResponse>;
  sessionId?: string;
  isComplete: boolean;
  isLoading: boolean;
  error?: string;
}
