import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PeopleSearchRequest = {
  domain: string;
  jobTitle?: string;
  jobFunction?: string;
  jobLevel?: string;
  location?: string;
  industry?: string;
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const peopleSearchRequestSchema: Schema<PeopleSearchRequest> = s.object<PeopleSearchRequest>(
  {
    domain: s.string(),
    jobTitle: s.optional(s.string()),
    jobFunction: s.optional(s.string()),
    jobLevel: s.optional(s.string()),
    location: s.optional(s.string()),
    industry: s.optional(s.string()),
    limit: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
