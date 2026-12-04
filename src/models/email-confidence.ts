import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EmailConfidence = {
  A: "A+",
  A2: "A",
  B: "B",
  C: "C",
} as const;
export type EmailConfidence = (typeof EmailConfidence)[keyof typeof EmailConfidence] | (string & {});

export const emailConfidenceSchema: EnumSchema<EmailConfidence> = s.enumOf<EmailConfidence>(EmailConfidence);
