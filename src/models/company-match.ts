import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CompanyMatch = {
  Match: "Match",
  NonActionableMatch: "Non-actionable Match",
  NoMatch: "No Match",
} as const;
export type CompanyMatch = (typeof CompanyMatch)[keyof typeof CompanyMatch] | (string & {});

export const companyMatchSchema: EnumSchema<CompanyMatch> = s.enumOf<CompanyMatch>(CompanyMatch);
