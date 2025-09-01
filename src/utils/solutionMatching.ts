import { AssessmentResponse, Solution, SolutionProvider } from '../types';

// Solution Database
export const solutionDatabase: Record<string, Record<string, Solution[]>> = {
  wasteManagement: {
    organicWaste: [
      {
        id: 'wood_pelletization',
        name: 'Wood Pelletization System',
        description: 'Convert wood waste into sellable pellets for biomass energy production',
        category: 'Waste to Energy',
        roiMonths: '18-24',
        costRange: '$50K-$200K',
        implementationComplexity: 'medium',
        providers: ['BioMass Solutions', 'Green Energy Systems'],
        matchScore: 95,
        benefits: [
          'Convert waste to revenue stream',
          'Reduce disposal costs by 80%',
          'Generate $50K-$150K annual revenue',
          'Improve sustainability metrics'
        ]
      },
      {
        id: 'biomass_boiler',
        name: 'Biomass Boiler Integration',
        description: 'Use organic waste for facility heating and process steam',
        category: 'Waste to Energy',
        roiMonths: '24-36',
        costRange: '$100K-$500K',
        implementationComplexity: 'high',
        providers: ['Renewable Heat Co', 'EcoBoiler Systems'],
        matchScore: 90,
        benefits: [
          'Reduce energy costs by 40-60%',
          'Eliminate waste disposal fees',
          'Carbon-neutral heating solution',
          'Long-term cost savings'
        ]
      },
      {
        id: 'composting_system',
        name: 'Industrial Composting System',
        description: 'Convert organic waste into high-quality compost for sale',
        category: 'Waste Processing',
        roiMonths: '12-18',
        costRange: '$25K-$100K',
        implementationComplexity: 'low',
        providers: ['Compost Solutions Inc', 'Green Waste Pro'],
        matchScore: 85,
        benefits: [
          'Create valuable byproduct',
          'Reduce waste volume by 70%',
          'Generate additional revenue',
          'Improve soil quality'
        ]
      }
    ],
    metalWaste: [
      {
        id: 'metal_recovery',
        name: 'Metal Recovery System',
        description: 'Automated sorting and recovery of metal waste for recycling',
        category: 'Waste Processing',
        roiMonths: '12-18',
        costRange: '$75K-$300K',
        implementationComplexity: 'medium',
        providers: ['MetalMax Recovery', 'Industrial Recycling Pro'],
        matchScore: 88,
        benefits: [
          'Recover valuable metals',
          'Reduce disposal costs',
          'Generate recycling revenue',
          'Improve sustainability score'
        ]
      }
    ],
    chemicalWaste: [
      {
        id: 'chemical_treatment',
        name: 'Chemical Waste Treatment System',
        description: 'On-site treatment and neutralization of chemical waste',
        category: 'Waste Treatment',
        roiMonths: '36-48',
        costRange: '$200K-$1M',
        implementationComplexity: 'high',
        providers: ['ChemTreat Solutions', 'Environmental Systems'],
        matchScore: 92,
        benefits: [
          'Eliminate hazardous waste disposal',
          'Reduce regulatory compliance costs',
          'Improve safety standards',
          'Long-term cost savings'
        ]
      }
    ]
  },
  energyEfficiency: {
    lighting: [
      {
        id: 'led_retrofit',
        name: 'LED Retrofit Program',
        description: 'Complete facility LED conversion with smart controls',
        category: 'Energy Efficiency',
        roiMonths: '6-12',
        costRange: '$10K-$100K',
        implementationComplexity: 'low',
        providers: ['Bright Solutions', 'Energy Savers Inc'],
        matchScore: 85,
        benefits: [
          'Reduce lighting costs by 60-80%',
          'Improve lighting quality',
          'Smart controls for optimization',
          'Quick payback period'
        ]
      }
    ],
    hvac: [
      {
        id: 'hvac_optimization',
        name: 'HVAC System Optimization',
        description: 'Advanced controls and efficiency improvements for HVAC systems',
        category: 'Energy Efficiency',
        roiMonths: '12-24',
        costRange: '$50K-$250K',
        implementationComplexity: 'medium',
        providers: ['Climate Control Pro', 'Efficiency First'],
        matchScore: 82,
        benefits: [
          'Reduce energy consumption by 20-40%',
          'Improve comfort and air quality',
          'Predictive maintenance',
          'Extended equipment life'
        ]
      }
    ]
  },
  renewableEnergy: {
    solar: [
      {
        id: 'solar_installation',
        name: 'Commercial Solar Installation',
        description: 'Rooftop or ground-mounted solar PV system',
        category: 'Renewable Energy',
        roiMonths: '48-72',
        costRange: '$100K-$1M',
        implementationComplexity: 'high',
        providers: ['Solar Solutions Co', 'Renewable Energy Partners'],
        matchScore: 78,
        benefits: [
          'Generate clean electricity',
          'Reduce energy bills',
          'Tax incentives available',
          'Long-term energy security'
        ]
      }
    ],
    wind: [
      {
        id: 'wind_turbine',
        name: 'Small Wind Turbine System',
        description: 'On-site wind energy generation for facilities',
        category: 'Renewable Energy',
        roiMonths: '60-84',
        costRange: '$200K-$800K',
        implementationComplexity: 'high',
        providers: ['Wind Energy Solutions', 'Green Power Systems'],
        matchScore: 75,
        benefits: [
          'Generate renewable electricity',
          'Reduce carbon footprint',
          'Energy independence',
          'Long-term cost stability'
        ]
      }
    ]
  }
};

// Solution Provider Database
export const solutionProviders: SolutionProvider[] = [
  {
    id: 'biomass_solutions',
    companyName: 'BioMass Solutions Inc.',
    contactEmail: 'solutions@biomass-inc.com',
    phone: '(555) 123-4567',
    specialties: ['Wood waste', 'Pelletization', 'Biomass systems'],
    serviceAreas: ['Pacific Northwest', 'California'],
    solutionTypes: ['waste_management', 'energy_efficiency'],
    website: 'https://biomass-solutions.com',
    description: 'Leading provider of biomass processing and waste-to-energy solutions',
    active: true
  },
  {
    id: 'circular_waste',
    companyName: 'Circular Waste Systems',
    contactEmail: 'info@circularwaste.com',
    phone: '(555) 234-5678',
    specialties: ['Industrial waste', 'Recycling', 'Circular economy'],
    serviceAreas: ['Midwest', 'Northeast'],
    solutionTypes: ['waste_management', 'supply_chain'],
    website: 'https://circularwaste.com',
    description: 'Innovative circular economy solutions for industrial waste streams',
    active: true
  },
  {
    id: 'renewable_energy_partners',
    companyName: 'Renewable Energy Partners',
    contactEmail: 'partners@renewableep.com',
    phone: '(555) 345-6789',
    specialties: ['Solar', 'Wind', 'Energy storage'],
    serviceAreas: ['National'],
    solutionTypes: ['energy_efficiency', 'carbon_footprint'],
    website: 'https://renewableep.com',
    description: 'Full-service renewable energy solutions for commercial and industrial clients',
    active: true
  },
  {
    id: 'efficiency_first',
    companyName: 'Efficiency First Consulting',
    contactEmail: 'consult@efficiencyfirst.com',
    phone: '(555) 456-7890',
    specialties: ['Energy audits', 'LED retrofits', 'HVAC optimization'],
    serviceAreas: ['Southeast', 'Texas'],
    solutionTypes: ['energy_efficiency', 'building_efficiency'],
    website: 'https://efficiencyfirst.com',
    description: 'Energy efficiency experts helping organizations reduce costs and carbon footprint',
    active: true
  }
];

// Matching Algorithm
export function calculateMatchScore(assessment: AssessmentResponse, solution: Solution): number {
  let score = 0;

  // Organization type alignment (20%)
  if (assessment.organizationType === 'company' && solution.category.includes('Industrial')) {
    score += 20;
  } else if (assessment.organizationType === 'municipality' && solution.category.includes('Municipal')) {
    score += 20;
  } else {
    score += 15; // General solutions
  }

  // Challenge alignment (40%)
  const challengeMatches: Record<string, string[]> = {
    waste_management: ['Waste to Energy', 'Waste Processing', 'Waste Treatment'],
    energy_costs: ['Energy Efficiency', 'Renewable Energy'],
    building_efficiency: ['Energy Efficiency', 'HVAC'],
    carbon_footprint: ['Renewable Energy', 'Energy Efficiency'],
    water_usage: ['Water Treatment', 'Water Management'],
    transportation: ['Fleet Management', 'Logistics'],
    regulatory_compliance: ['Waste Treatment', 'Environmental'],
    supply_chain: ['Circular Economy', 'Waste Processing']
  };

  const relevantCategories = challengeMatches[assessment.primaryChallenge] || [];
  if (relevantCategories.some(cat => solution.category.includes(cat))) {
    score += 40;
  } else {
    score += 20; // Partial match
  }

  // Implementation capacity alignment (25%)
  if (assessment.implementationCapacity) {
    const capacityMatches: Record<string, string[]> = {
      turnkey_solution: ['high', 'medium'],
      equipment_purchase: ['medium', 'high'],
      consulting_first: ['low', 'medium'],
      pilot_project: ['low', 'medium'],
      partnership: ['medium', 'high'],
      diy_guidance: ['low']
    };

    const suitableComplexities = capacityMatches[assessment.implementationCapacity] || [];
    if (suitableComplexities.includes(solution.implementationComplexity)) {
      score += 25;
    } else {
      score += 10;
    }
  }

  // Budget alignment (15%)
  if (assessment.budgetSituation) {
    const budgetMatches: Record<string, string[]> = {
      limited_budget: ['$10K-$100K', '$25K-$100K'],
      capital_budget: ['$100K-$500K', '$200K-$1M'],
      financing_interested: ['$50K-$200K', '$100K-$500K'],
      grant_funding: ['$200K-$1M', '$100K-$500K'],
      revenue_generating: ['$50K-$200K', '$25K-$100K'],
      pilot_budget: ['$10K-$100K', '$25K-$100K']
    };

    const suitableCostRanges = budgetMatches[assessment.budgetSituation] || [];
    if (suitableCostRanges.some(range => solution.costRange.includes(range))) {
      score += 15;
    } else {
      score += 5;
    }
  }

  return Math.min(100, score);
}

export function generateSolutions(assessment: AssessmentResponse): Solution[] {
  const allSolutions: Solution[] = [];
  
  // Flatten solution database
  Object.values(solutionDatabase).forEach(category => {
    Object.values(category).forEach(solutions => {
      allSolutions.push(...solutions);
    });
  });

  // Calculate match scores and filter relevant solutions
  const scoredSolutions = allSolutions
    .map(solution => ({
      ...solution,
      matchScore: calculateMatchScore(assessment, solution)
    }))
    .filter(solution => solution.matchScore > 50)
    .sort((a, b) => b.matchScore - a.matchScore);

  // Return top 3 solutions
  return scoredSolutions.slice(0, 3);
}

export function findMatchingProviders(solutions: Solution[]): SolutionProvider[] {
  const providerIds = new Set<string>();
  
  solutions.forEach(solution => {
    solution.providers.forEach(providerName => {
      const provider = solutionProviders.find(p => p.companyName === providerName);
      if (provider) {
        providerIds.add(provider.id);
      }
    });
  });

  return solutionProviders.filter(provider => providerIds.has(provider.id));
}
