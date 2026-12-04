import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  company6SenseEnrichmentApiSchema,
  type Company6SenseEnrichmentApi,
} from "./company6-sense-enrichment-api.js";
import { educationSchema, type Education } from "./education.js";
import { emailConfidenceSchema, type EmailConfidence } from "./email-confidence.js";

export type EnrichedContact = {
  id?: string;
  email?: string;
  emailConfidence?: EmailConfidence;
  fullName?: string;
  firstName?: string;
  lastName?: string;
  jobTitle?: string;
  jobFunction?: string;
  jobLevel?: string;
  jobSeniority?: string;
  phone?: string;
  mobilePhone?: string;
  linkedinUrl?: string;
  linkedinId?: string;
  twitterHandle?: string;
  location?: string;
  skills?: string[];
  education?: Education[];
  company?: Company6SenseEnrichmentApi;
  referenceKeys?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enrichedContactSchema: Schema<EnrichedContact> = s.object<EnrichedContact>(
  {
    id: s.optional(s.string()),
    email: s.optional(s.string()),
    emailConfidence: s.optional(s.lazy(() => emailConfidenceSchema)),
    fullName: s.optional(s.string()),
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    jobTitle: s.optional(s.string()),
    jobFunction: s.optional(s.string()),
    jobLevel: s.optional(s.string()),
    jobSeniority: s.optional(s.string()),
    phone: s.optional(s.string()),
    mobilePhone: s.optional(s.string()),
    linkedinUrl: s.optional(s.string()),
    linkedinId: s.optional(s.string()),
    twitterHandle: s.optional(s.string()),
    location: s.optional(s.string()),
    skills: s.optional(s.array(s.string())),
    education: s.optional(s.array(s.lazy(() => educationSchema))),
    company: s.optional(s.lazy(() => company6SenseEnrichmentApiSchema)),
    referenceKeys: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
