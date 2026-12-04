import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { companySchema, type Company } from "./company.js";
import { confidenceSchema, type Confidence } from "./confidence.js";
import { productScoreSchema, type ProductScore } from "./product-score.js";
import { segmentsSchema, type Segments } from "./segments.js";

export type CompanyDetailsResponse = {
  company?: Company;
  scores?: ProductScore[];
  segments?: Segments;
  confidence?: Confidence;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const companyDetailsResponseSchema: Schema<CompanyDetailsResponse> = s.object<CompanyDetailsResponse>(
  {
    company: s.optional(s.lazy(() => companySchema)),
    scores: s.optional(s.array(s.lazy(() => productScoreSchema))),
    segments: s.optional(s.lazy(() => segmentsSchema)),
    confidence: s.optional(s.lazy(() => confidenceSchema)),
  },
  { additionalProperties: s.json() },
);
