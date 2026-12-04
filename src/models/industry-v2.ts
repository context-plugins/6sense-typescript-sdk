import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IndustryV2 = {
  industry?: string;
  subindustry?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const industryV2Schema: Schema<IndustryV2> = s.object<IndustryV2>(
  {
    industry: s.optional(s.string()),
    subindustry: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
