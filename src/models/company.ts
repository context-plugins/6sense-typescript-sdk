import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { companyMatchSchema, type CompanyMatch } from "./company-match.js";
import { industryV2Schema, type IndustryV2 } from "./industry-v2.js";

export type Company = {
  companyMatch?: CompanyMatch;
  additionalComment?: string;
  companyId?: string;
  domain?: string;
  name?: string;
  region?: string;
  country?: string;
  countryIsoCode?: string;
  state?: string;
  stateCode?: string;
  city?: string;
  address?: string;
  zip?: string;
  phone?: string;
  industry?: string;
  industryV2?: IndustryV2[];
  employeeRange?: string;
  employeeCount?: number;
  revenueRange?: string;
  annualRevenue?: number;
  isBlacklisted?: boolean;
  is6Qa?: boolean;
  geoIpCountry?: string;
  geoIpState?: string;
  geoIpCity?: string;
  sic?: string;
  sicDescription?: string;
  naics?: string;
  naicsDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const companySchema: Schema<Company> = s.object<Company>(
  {
    companyMatch: s.optional(s.lazy(() => companyMatchSchema)),
    additionalComment: s.optional(s.string()),
    companyId: s.optional(s.string()),
    domain: s.optional(s.string()),
    name: s.optional(s.string()),
    region: s.optional(s.string()),
    country: s.optional(s.string()),
    countryIsoCode: s.optional(s.string()),
    state: s.optional(s.string()),
    stateCode: s.optional(s.string()),
    city: s.optional(s.string()),
    address: s.optional(s.string()),
    zip: s.optional(s.string()),
    phone: s.optional(s.string()),
    industry: s.optional(s.string()),
    industryV2: s.optional(s.array(s.lazy(() => industryV2Schema))),
    employeeRange: s.optional(s.string()),
    employeeCount: s.optional(s.int()),
    revenueRange: s.optional(s.string()),
    annualRevenue: s.optional(s.float64()),
    isBlacklisted: s.optional(s.boolean()),
    is6Qa: s.optional(s.boolean()),
    geoIpCountry: s.optional(s.string()),
    geoIpState: s.optional(s.string()),
    geoIpCity: s.optional(s.string()),
    sic: s.optional(s.string()),
    sicDescription: s.optional(s.string()),
    naics: s.optional(s.string()),
    naicsDescription: s.optional(s.string()),
    _keysMap: {
      companyMatch: "company_match",
      additionalComment: "additional_comment",
      countryIsoCode: "country_iso_code",
      stateCode: "state_code",
      industryV2: "industry_v2",
      employeeRange: "employee_range",
      employeeCount: "employee_count",
      revenueRange: "revenue_range",
      annualRevenue: "annual_revenue",
      isBlacklisted: "is_blacklisted",
      is6Qa: "is_6qa",
      geoIpCountry: "geoIP_country",
      geoIpState: "geoIP_state",
      geoIpCity: "geoIP_city",
      sicDescription: "sic_description",
      naicsDescription: "naics_description",
    },
  },
  { additionalProperties: s.json() },
);
