import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  productScore6SensePeopleApiSchema,
  type ProductScore6SensePeopleApi,
} from "./product-score6-sense-people-api.js";

export type ScribeScoreResponse = {
  scores?: ProductScore6SensePeopleApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scribeScoreResponseSchema: Schema<ScribeScoreResponse> = s.object<ScribeScoreResponse>(
  {
    scores: s.optional(s.array(s.lazy(() => productScore6SensePeopleApiSchema))),
  },
  { additionalProperties: s.json() },
);
