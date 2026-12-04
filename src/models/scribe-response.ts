import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firmographsInternalSchema, firmographsSchema, type Firmographs } from "./firmographs.js";
import {
  productScore6SensePeopleApiSchema,
  type ProductScore6SensePeopleApi,
} from "./product-score6-sense-people-api.js";
import {
  segments6SenseEnrichmentApiSchema,
  type Segments6SenseEnrichmentApi,
} from "./segments6-sense-enrichment-api.js";

export type ScribeResponse = {
  company?: Firmographs;
  scores?: ProductScore6SensePeopleApi[];
  segments?: Segments6SenseEnrichmentApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const scribeResponseProperties: s.Shape<ScribeResponse> = {
  company: s.optional(s.lazy(() => firmographsInternalSchema)),
  scores: s.optional(s.array(s.lazy(() => productScore6SensePeopleApiSchema))),
  segments: s.optional(s.lazy(() => segments6SenseEnrichmentApiSchema)),
};

export const scribeResponseInternalSchema: Schema<ScribeResponse> = s.object<ScribeResponse>(
  scribeResponseProperties,
  { additionalProperties: s.json() },
);

export const scribeResponseSchema: Schema<ScribeResponse> = s.lazySchema(() =>
  s.object<ScribeResponse>(
    {
      ...scribeResponseProperties,
      company: s.optional(s.lazy(() => firmographsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
