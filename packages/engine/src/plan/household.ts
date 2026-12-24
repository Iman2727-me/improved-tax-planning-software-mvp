/** A household file: the base year as filed, the planning year, and how later years are projected. */
import type { YearFacts } from '../types.ts';

export interface ProjectionAssumptions {
  /** Annual growth applied to wages, business receipts and expenses when a later year has no facts of its own (decimal string). */
  incomeGrowth?: string;
  /** Annual growth of retirement account balances (decimal string). */
  investmentReturn?: string;
  /** Annual inflation used for law values after the last enacted year (decimal string). */
  inflation?: string;
  /** Annual cost-of-living increase for Social Security benefits (decimal string). */
  socialSecurityCola?: string;
}

export interface Household {
  id: string;
  name: string;
  /** One-paragraph story in plain language. */
  story: string;
  /** The planning question the client is asking. */
  question: string;
  baseYear: number;
  planYear: number;
  /** Facts by tax year. The base year is the return as filed; the plan year is the current-year projection. */
  years: Record<number, YearFacts>;
  projection?: ProjectionAssumptions;
  state?: string;
}
