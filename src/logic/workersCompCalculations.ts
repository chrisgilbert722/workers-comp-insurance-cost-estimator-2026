export interface WorkersCompInput {
  stateTier: string;
  industryClass: string;
  totalPayroll: number;
  claimsHistory: string;
  coverageTier: string;
}

export interface WorkersCompResult {
  totalCostLow: number;
  totalCostHigh: number;
  costPer100Low: number;
  costPer100High: number;
  riskAdjustmentLow: number;
  riskAdjustmentHigh: number;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const STATE_BASE_RATES: Record<string, [number, number]> = {
  'low': [0.55, 0.85],
  'moderate': [0.85, 1.30],
  'high': [1.30, 1.80],
  'very-high': [1.80, 2.50],
};

const INDUSTRY_MULTIPLIERS: Record<string, [number, number]> = {
  'office': [1.0, 1.2],
  'retail': [2.0, 2.5],
  'manufacturing': [3.0, 4.0],
  'construction': [5.0, 7.0],
  'high-risk': [7.0, 10.0],
};

const CLAIMS_MODIFIERS: Record<string, [number, number]> = {
  'clean': [0.75, 0.85],
  'minor': [0.95, 1.05],
  'moderate': [1.15, 1.30],
  'severe': [1.40, 1.65],
};

const COVERAGE_MULTIPLIERS: Record<string, [number, number]> = {
  'basic': [1.0, 1.0],
  'standard': [1.10, 1.15],
  'premium': [1.25, 1.35],
};

export function calculateWorkersComp(input: WorkersCompInput): WorkersCompResult {
  const stateRate = STATE_BASE_RATES[input.stateTier] ?? STATE_BASE_RATES['moderate']!;
  const industry = INDUSTRY_MULTIPLIERS[input.industryClass] ?? INDUSTRY_MULTIPLIERS['office']!;
  const claims = CLAIMS_MODIFIERS[input.claimsHistory] ?? CLAIMS_MODIFIERS['clean']!;
  const coverage = COVERAGE_MULTIPLIERS[input.coverageTier] ?? COVERAGE_MULTIPLIERS['standard']!;

  const ratePer100Low = stateRate[0] * industry[0] * claims[0] * coverage[0];
  const ratePer100High = stateRate[1] * industry[1] * claims[1] * coverage[1];

  const payrollUnits = input.totalPayroll / 100;
  const totalCostLow = ratePer100Low * payrollUnits;
  const totalCostHigh = ratePer100High * payrollUnits;

  const baseOnlyLow = stateRate[0] * industry[0] * payrollUnits;
  const baseOnlyHigh = stateRate[1] * industry[1] * payrollUnits;
  const riskAdjustmentLow = totalCostLow - baseOnlyLow;
  const riskAdjustmentHigh = totalCostHigh - baseOnlyHigh;

  const breakdown: WorkersCompResult['breakdown'] = [
    { label: 'State Base Rate (per $100)', valueLow: `$${stateRate[0].toFixed(2)}`, valueHigh: `$${stateRate[1].toFixed(2)}` },
    { label: 'Industry Multiplier', valueLow: `${industry[0].toFixed(1)}x`, valueHigh: `${industry[1].toFixed(1)}x` },
    { label: 'Claims History Modifier', valueLow: `${claims[0].toFixed(2)}x`, valueHigh: `${claims[1].toFixed(2)}x` },
    { label: 'Coverage Tier Multiplier', valueLow: `${coverage[0].toFixed(2)}x`, valueHigh: `${coverage[1].toFixed(2)}x` },
    { label: 'Effective Rate (per $100)', valueLow: `$${ratePer100Low.toFixed(2)}`, valueHigh: `$${ratePer100High.toFixed(2)}` },
    { label: 'Risk Adjustment Impact', valueLow: fmt(riskAdjustmentLow), valueHigh: fmt(riskAdjustmentHigh) },
    { label: 'Total Estimated Premium', valueLow: fmt(totalCostLow), valueHigh: fmt(totalCostHigh) },
  ];

  return { totalCostLow, totalCostHigh, costPer100Low: ratePer100Low, costPer100High: ratePer100High, riskAdjustmentLow, riskAdjustmentHigh, breakdown };
}

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
