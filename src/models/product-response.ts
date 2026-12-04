import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProductResponse = {
  org?: string;
  products?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productResponseSchema: Schema<ProductResponse> = s.object<ProductResponse>(
  {
    org: s.optional(s.string()),
    products: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
