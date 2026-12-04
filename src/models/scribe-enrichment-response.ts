import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firmographsInternalSchema, firmographsSchema, type Firmographs } from "./firmographs.js";
import {
  segments6SenseEnrichmentApiSchema,
  type Segments6SenseEnrichmentApi,
} from "./segments6-sense-enrichment-api.js";

export type ScribeEnrichmentResponse = {
  company?: Firmographs;
  segments?: Segments6SenseEnrichmentApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const scribeEnrichmentResponseProperties: s.Shape<ScribeEnrichmentResponse> = {
  company: s.optional(s.lazy(() => firmographsInternalSchema)),
  segments: s.optional(s.lazy(() => segments6SenseEnrichmentApiSchema)),
};

export const scribeEnrichmentResponseInternalSchema: Schema<ScribeEnrichmentResponse> =
  s.object<ScribeEnrichmentResponse>(scribeEnrichmentResponseProperties, { additionalProperties: s.json() });

export const scribeEnrichmentResponseSchema: Schema<ScribeEnrichmentResponse> = s.lazySchema(() =>
  s.object<ScribeEnrichmentResponse>(
    {
      ...scribeEnrichmentResponseProperties,
      company: s.optional(s.lazy(() => firmographsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
