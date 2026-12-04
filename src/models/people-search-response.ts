import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { personSummarySchema, type PersonSummary } from "./person-summary.js";

export type PeopleSearchResponse = {
  people?: PersonSummary[];
  totalResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const peopleSearchResponseSchema: Schema<PeopleSearchResponse> = s.object<PeopleSearchResponse>(
  {
    people: s.optional(s.array(s.lazy(() => personSummarySchema))),
    totalResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
