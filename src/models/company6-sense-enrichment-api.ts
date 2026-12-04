import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Company6SenseEnrichmentApi = {
  id?: string;
  name?: string;
  domain?: string;
  country?: string;
  state?: string;
  city?: string;
  industry?: string;
  employees?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const company6SenseEnrichmentApiSchema: Schema<Company6SenseEnrichmentApi> =
  s.object<Company6SenseEnrichmentApi>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      domain: s.optional(s.string()),
      country: s.optional(s.string()),
      state: s.optional(s.string()),
      city: s.optional(s.string()),
      industry: s.optional(s.string()),
      employees: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
