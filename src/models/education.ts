import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Education = {
  schoolName?: string;
  degrees?: string[];
  startDate?: string;
  endDate?: string;
  schoolWebsite?: string;
  schoolLocation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const educationSchema: Schema<Education> = s.object<Education>(
  {
    schoolName: s.optional(s.string()),
    degrees: s.optional(s.array(s.string())),
    startDate: s.optional(s.string()),
    endDate: s.optional(s.string()),
    schoolWebsite: s.optional(s.string()),
    schoolLocation: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
