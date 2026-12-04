import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PersonSummary = {
  id?: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  jobTitle?: string;
  jobFunction?: string;
  jobLevel?: string;
  location?: string;
  linkedinUrl?: string;
  hasEmail?: boolean;
  hasPhone?: boolean;
  hasMobilePhone?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personSummarySchema: Schema<PersonSummary> = s.object<PersonSummary>(
  {
    id: s.optional(s.string()),
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    fullName: s.optional(s.string()),
    jobTitle: s.optional(s.string()),
    jobFunction: s.optional(s.string()),
    jobLevel: s.optional(s.string()),
    location: s.optional(s.string()),
    linkedinUrl: s.optional(s.string()),
    hasEmail: s.optional(s.boolean()),
    hasPhone: s.optional(s.boolean()),
    hasMobilePhone: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
