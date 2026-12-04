import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enrichedContactSchema, type EnrichedContact } from "./enriched-contact.js";

export type EnrichmentResponse = {
  contacts?: EnrichedContact[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enrichmentResponseSchema: Schema<EnrichmentResponse> = s.object<EnrichmentResponse>(
  {
    contacts: s.optional(s.array(s.lazy(() => enrichedContactSchema))),
  },
  { additionalProperties: s.json() },
);
