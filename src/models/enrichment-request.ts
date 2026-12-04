import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** At least one of email, linkedInUrl, or peopleId is required. */
export type EnrichmentRequest = {
  email?: string;
  linkedInUrl?: string;
  peopleId?: string;
  referenceKeys?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enrichmentRequestSchema: Schema<EnrichmentRequest> = s.object<EnrichmentRequest>(
  {
    email: s.optional(s.string()),
    linkedInUrl: s.optional(s.string()),
    peopleId: s.optional(s.string()),
    referenceKeys: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
