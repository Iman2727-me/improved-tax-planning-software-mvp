/**
 * Household facts: the input document for one tax year.
 * Money is `Num` (number or decimal string); the engine converts to Decimal on read.
 * All ids are stable strings so scenario changes and overrides can address anything by path.
 */
import type { Num } from './decimal.ts';

export type FilingStatus = 'single' | 'mfj' | 'mfs' | 'hoh';
export type StateCode = string;

export interface Override {
  nodeId: string;
  value: string;
  reason: string;
  user: string;
  at: string;
  /** 'import' when the override came from the tax software, 'manual' when typed here. */
  source?: 'import' | 'manual';
}

export interface Person {
  id: string;
  name: string;
  /** Fake identifiers only: SSNs start with 000. */
  ssn?: string;
  /** YYYY-MM-DD */
  dob: string;
  role: 'taxpayer' | 'spouse' | 'dependent';
  blind?: boolean;
  /** Dependents: has a Social Security number valid for the child tax credit. Default true. */
  hasSsn?: boolean;
  /** Enrolled in Medicare Part B (for IRMAA). Default: age 65 or over. */
  onMedicare?: boolean;
}

export interface W2 {
  id: string;
  personId: string;
  employer: string;
  wages: Num;
  fedWithholding?: Num;
  ssWages?: Num;
  medicareWages?: Num;
  state?: StateCode;
  stateWages?: Num;
  stateWithholding?: Num;
}

export interface InterestItem { id: string; payer: string; amount: Num; taxExempt?: Num; usTreasury?: Num }
export interface DividendItem { id: string; payer: string; ordinary: Num; qualified?: Num; capGainDist?: Num; sec199A?: Num; foreignTax?: Num }

export interface CapitalTxn {
  id: string;
  description: string;
  term: 'short' | 'long';
  proceeds: Num;
  basis: Num;
  /** Portion of a long-term gain taxed at the 28% (collectibles) or 25% (unrecaptured sec. 1250) maximum rate. */
  gain28?: Num;
  unrecaptured1250?: Num;
  /** Gain from an active trade or business interest: excluded from net investment income (IRC 1411(c)(4)). */
  niitExempt?: boolean;
  state?: StateCode;
}

/** A sale of a business or property that can be reported in a lump sum or on the installment method (Form 6252). */
export interface BusinessSale {
  id: string;
  description: string;
  saleYear: number;
  sellingPrice: Num;
  basis: Num;
  sellingExpenses?: Num;
  /** Ordinary depreciation recapture, fully taxed in the year of sale. */
  recapture?: Num;
  unrecaptured1250?: Num;
  method: 'lump' | 'installment';
  /** A stock sale taxed as an asset sale (IRC 338(h)(10), 336(e), or an F-reorganization). The ordinary part of the gain goes in `recapture`. */
  assetSaleElection?: boolean;
  /** Cash received in the year of sale (installment method). */
  downPayment?: Num;
  /** Years over which the rest is paid in equal principal amounts, starting the year after the sale. */
  noteYears?: number;
  /** Annual interest rate on the note as a decimal, e.g. 0.06. */
  noteRate?: Num;
  niitExempt?: boolean;
  state?: StateCode;
}

export interface RetirementAccount {
  id: string;
  personId: string;
  kind: 'traditionalIra' | 'rothIra' | 'employerPlan';
  /** Balance on December 31 of the prior year. */
  balanceStart: Num;
  /** After-tax basis in traditional IRAs (Form 8606). */
  basis?: Num;
  /** Balance on December 31 of this year, when known (Form 8606 line 6). */
  balanceEnd?: Num;
}
export interface RetirementDistribution {
  id: string;
  personId: string;
  kind: 'ira' | 'pension';
  payer?: string;
  gross: Num;
  /** For pensions: taxable amount if different from gross. */
  taxable?: Num;
  fedWithholding?: Num;
  stateWithholding?: Num;
  /** Portion given directly to charity (qualified charitable distribution). */
  qcd?: Num;
}
export interface RothConversion { id: string; personId: string; amount: Num }
export interface SocialSecurity { id: string; personId: string; benefits: Num; fedWithholding?: Num }

export interface Retirement {
  accounts?: RetirementAccount[];
  distributions?: RetirementDistribution[];
  conversions?: RothConversion[];
  /** When true, traditional IRA distributions are raised to the required minimum distribution. */
  autoRmd?: boolean;
}

// ---------------------------------------------------------------------------------------------
// Entities
// ---------------------------------------------------------------------------------------------

export interface Pnl {
  grossReceipts?: Num;
  returns?: Num;
  cogs?: Num;
  otherIncome?: Num;
  /** W-2 wages paid to employees other than officers/owners. */
  wages?: Num;
  /** Employer payroll taxes on those wages. */
  payrollTaxes?: Num;
  employeeBenefits?: Num;
  rent?: Num;
  interest?: Num;
  taxes?: Num;
  insurance?: Num;
  repairs?: Num;
  /** Depreciation not tracked in the asset register. */
  depreciation?: Num;
  /** Sec. 179 expense elected, when not tracked in the asset register. */
  sec179?: Num;
  otherExpenses?: Num;
  /** Schedule F only: income and expense lines keyed by form line (see FARM_INCOME / FARM_EXPENSES). `costOfResale` is subtracted. */
  farmIncome?: Record<string, Num>;
  farmExpenses?: Record<string, Num>;
  // Separately stated items (pass through to owners with their character).
  interestIncome?: Num;
  ordinaryDividends?: Num;
  qualifiedDividends?: Num;
  capGainShort?: Num;
  capGainLong?: Num;
  sec1231?: Num;
  charitable?: Num;
  nondeductible?: Num;
  taxExemptIncome?: Num;
}

export interface Asset {
  id: string;
  description: string;
  cost: Num;
  /** YYYY-MM-DD */
  placedInService: string;
  /** MACRS recovery class. */
  recoveryClass: '3' | '5' | '7' | '10' | '15' | '20' | '27.5' | '39';
  /** Acquired after January 19, 2025 (controls the bonus percentage under P.L. 119-21). Default: derived from placedInService. */
  acquiredAfterJan192025?: boolean;
  sec179?: Num;
  /** Take bonus depreciation on this asset. */
  bonus?: boolean;
  /** Depreciation taken in earlier years, when the asset was placed in service before the first modeled year. */
  priorDepreciation?: Num;
  /** Over 6,000 lb vehicle subject to the SUV sec. 179 limit. */
  suv?: boolean;
  disposed?: boolean;
}

export interface PtetElection {
  elected: boolean;
  /** Preparer-entered payment made during the year; default is the computed liability. */
  paidInYear?: Num;
}

export interface EntityBase {
  id: string;
  name: string;
  /** Fake identifiers only: EINs start with 00. */
  ein?: string;
  /** Specified service trade or business (doctors, consultants, etc.). */
  sstb?: boolean;
  /** Counts as a qualified trade or business for the QBI deduction. Default true except rentals. */
  qbiEligible?: boolean;
  /** Businesses sharing a group id are aggregated for QBI (Form 8995-A Schedule B). */
  aggregationGroup?: string;
  /** Unadjusted basis immediately after acquisition of qualified property, when not derived from assets. */
  ubia?: Num;
  /** Home state and apportionment fractions by state (decimal). */
  state?: StateCode;
  apportionment?: Record<StateCode, Num>;
  ptet?: Record<StateCode, PtetElection>;
  pnl: Pnl;
  assets?: Asset[];
  /** Entire interest disposed of in a taxable sale this year (frees suspended passive losses). */
  disposedThisYear?: boolean;
  /** Patron of an agricultural or horticultural cooperative (Form 8995-A Schedule D). */
  patron?: { qbiFromCoop?: Num; w2FromCoop?: Num };
  /** Books imported year to date; used by the annualization importer, not by the engine. */
  ytd?: unknown;
}

export interface Officer {
  /** Person in the household. */
  id: string;
  wages: Num;
  fedWithholding?: Num;
  stateWithholding?: Num;
  /** Employee 401(k) deferral. */
  deferral?: Num;
  /** Employer retirement contribution (profit sharing, match, SEP). */
  employerRetirement?: Num;
  /** Health insurance premiums paid by the corporation for a more-than-2% shareholder. */
  healthInsurance?: Num;
  workState?: StateCode;
}

export interface Owner {
  /** Person id when the owner is in the household; any other string for outside owners. */
  id: string;
  name?: string;
  inHousehold: boolean;
  /** Ownership fraction as a decimal (0.5 = 50%). */
  pct: Num;
  materialParticipation?: boolean;
  contributions?: Num;
  distributions?: Num;
  // Partnership only:
  guaranteedPayment?: Num;
  /** General partner or LLC member whose share is self-employment income. */
  seSubject?: boolean;
  /** Health insurance paid by the partnership for the partner (a guaranteed payment). */
  healthInsurance?: Num;
  /** Increase (+) or decrease (-) in the partner's share of liabilities. */
  liabilityChange?: Num;
}

export interface SCorp extends EntityBase {
  kind: 'scorp';
  officers: Officer[];
  owners: Owner[];
  /** State unemployment tax on officer wages. */
  sutaRate?: Num;
  sutaWageBase?: Num;
  /** Defined benefit plan contribution deducted by the corporation. */
  definedBenefit?: Num;
}
export interface Partnership extends EntityBase {
  kind: 'partnership';
  owners: Owner[];
}
export interface SoleProp extends EntityBase {
  kind: 'soleProp';
  /** Reported on Schedule F (farming) instead of Schedule C. Farm-specific rules (income averaging, CCC loans) are not modeled. */
  farm?: boolean;
  ownerId: string;
  healthInsurance?: Num;
  retirement?: {
    plan: 'none' | 'sep' | 'solo401k' | 'definedBenefit';
    employeeDeferral?: Num;
    employerContribution?: Num;
    definedBenefit?: Num;
  };
}
export interface Rental extends EntityBase {
  kind: 'rental';
  /** Household's ownership fraction. Default 1. */
  ownerPct?: Num;
  activeParticipation?: boolean;
  realEstateProfessional?: boolean;
  propertyType?: 'residential' | 'commercial';
}
/** A K-1 from an entity the firm does not prepare: the K-1 is an input, and is flagged as external. */
export interface ExternalK1 extends EntityBase {
  kind: 'externalK1';
  entityType: 'scorp' | 'partnership' | 'trust';
  ownerId: string;
  passive?: boolean;
  k1: {
    ordinary?: Num;
    rentalRealEstate?: Num;
    interest?: Num;
    ordinaryDividends?: Num;
    qualifiedDividends?: Num;
    capGainShort?: Num;
    capGainLong?: Num;
    sec1231?: Num;
    sec179?: Num;
    guaranteedPayments?: Num;
    seEarnings?: Num;
    charitable?: Num;
    /** Sec. 199A statement. */
    qbi?: Num;
    w2Wages?: Num;
    ubia?: Num;
    reitDividends?: Num;
    ptpIncome?: Num;
    distributions?: Num;
  };
}
export type Entity = SCorp | Partnership | SoleProp | Rental | ExternalK1;

// ---------------------------------------------------------------------------------------------
// Tax attributes ledger
// ---------------------------------------------------------------------------------------------

export type AttrKind =
  | 'nol' | 'passive' | 'basisSuspended' | 'atRiskSuspended' | 'qbiLoss' | 'reitPtpLoss'
  | 'charitable' | 'sec179' | 'capLossShort' | 'capLossLong' | 'amtCredit'
  | 'stockBasis' | 'debtBasis' | 'partnerBasis' | 'atRisk';

export interface AttrRow {
  id: string;
  kind: AttrKind;
  activityId?: string;
  personId?: string;
  originYear: number;
  /** Regular-tax amount available at the start of the year. */
  amount: Num;
  /** AMT amount, when different. */
  amt?: Num;
  state?: Record<StateCode, Num>;
  /** For suspended losses: the part that is qualified business income when released. */
  qbi?: Num;
  used?: Array<{ year: number; amount: string }>;
  note?: string;
}

// ---------------------------------------------------------------------------------------------
// The year document
// ---------------------------------------------------------------------------------------------

export interface Itemized {
  medical?: Num;
  /** State income tax paid in the year other than withholding and estimates recorded elsewhere (e.g. balance due with last year's return). */
  stateIncomeTaxOther?: Num;
  realEstateTax?: Num;
  personalPropertyTax?: Num;
  mortgageInterest?: Num;
  investmentInterest?: Num;
  charityCash?: Num;
  charityNonCash?: Num;
  other?: Num;
  /** Preparer election. Default: whichever is larger. */
  election?: 'auto' | 'itemize' | 'standard';
}

export interface Payments {
  /** Federal estimated payments by quarter (Q1..Q4). */
  fedEstimates?: Num[];
  stateEstimates?: Record<StateCode, Num[]>;
  priorYearOverpaymentApplied?: Num;
  extensionPayment?: Num;
}

export interface Residency { state: StateCode; from?: string; to?: string }

export interface YearFacts {
  year: number;
  filingStatus: FilingStatus;
  people: Person[];
  residency?: Residency[];
  w2s?: W2[];
  interest?: InterestItem[];
  dividends?: DividendItem[];
  capitalTxns?: CapitalTxn[];
  sales?: BusinessSale[];
  retirement?: Retirement;
  socialSecurity?: SocialSecurity[];
  otherIncome?: Array<{ id: string; description: string; amount: Num }>;
  entities?: Entity[];
  itemized?: Itemized;
  adjustments?: { hsa?: Num; iraDeduction?: Num; studentLoanInterest?: Num; other?: Num };
  credits?: { foreignTax?: Num; otherNonrefundable?: Num; otherRefundable?: Num };
  amt?: { isoSpread?: Num; privateActivityBondInterest?: Num; depreciationAdjustment?: Num; other?: Num };
  payments?: Payments;
  /** Last year's totals, for the estimated tax safe harbor. */
  priorYear?: { agi?: Num; totalTax?: Num; stateTax?: Record<StateCode, Num> };
  attributes?: AttrRow[];
  overrides?: Override[];
  /** Key lines from the return as filed, keyed by node id, for reconciliation. */
  filed?: Record<string, Num>;
  /** Filing positions where the law is unsettled; each default is documented in docs/KNOWN_LIMITATIONS.md. */
  positions?: {
    /** IRS FAQ A39: a more-than-2% S corporation shareholder's health insurance deduction also reduces QBI at the shareholder level. Default true. */
    sCorpHealthInsuranceReducesQbi?: boolean;
    /** Count rental income toward the $1,000 active-QBI test for the 2026 minimum deduction. Default false (draft Form 8995 instructions). */
    rentalCountsAsActiveQbi?: boolean;
  };
  /** Items present in the source data that this build does not compute; shown as flags. */
  notModeled?: Array<{ item: string; detail?: string }>;
}
