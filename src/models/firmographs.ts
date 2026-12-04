import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Firmographs = {
  domain?: string;
  name?: string;
  region?: string;
  country?: string;
  countryIsoCode?: string;
  state?: string;
  city?: string;
  streetAddress?: string;
  postalCode?: string;
  companyPhone?: string;
  industry?: string;
  employeeRange?: string;
  revenueRange?: string;
  employeeCount?: string;
  annualRevenue?: string;
  segments?: string[];
  industryV2RankedList?: string[];
  siccode?: string;
  naicscode?: string;
  sicdescription?: string;
  naicsdescription?: string;
  naciscode?: string;
  industryV2?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const firmographsProperties: s.Shape<Firmographs> = {
  domain: s.optional(s.string()),
  name: s.optional(s.string()),
  region: s.optional(s.string()),
  country: s.optional(s.string()),
  countryIsoCode: s.optional(s.string()),
  state: s.optional(s.string()),
  city: s.optional(s.string()),
  streetAddress: s.optional(s.string()),
  postalCode: s.optional(s.string()),
  companyPhone: s.optional(s.string()),
  industry: s.optional(s.string()),
  employeeRange: s.optional(s.string()),
  revenueRange: s.optional(s.string()),
  employeeCount: s.optional(s.string()),
  annualRevenue: s.optional(s.string()),
  segments: s.optional(s.array(s.string())),
  industryV2RankedList: s.optional(s.array(s.string())),
  siccode: s.optional(s.string()),
  naicscode: s.optional(s.string()),
  sicdescription: s.optional(s.string()),
  naicsdescription: s.optional(s.string()),
  naciscode: s.optional(s.string()),
  industryV2: s.optional(s.array(s.string())),
  _keysMap: {
    countryIsoCode: "countryISOCode",
    industryV2: "industry_v2",
  },
};

export const firmographsInternalSchema: Schema<Firmographs> = s.object<Firmographs>(firmographsProperties, {
  additionalProperties: s.json(),
});

export const firmographsSchema: Schema<Firmographs> = s.lazySchema(() =>
  s.object<Firmographs>(
    {
      ...firmographsProperties,
      segments: s.optional(s.array(s.string()).check(s.uniqueItems())),
    },
    { additionalProperties: s.json() },
  ),
);
