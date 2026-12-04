import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listSchema, type List } from "./list.js";

export type Segments = {
  ids?: number[];
  names?: string[];
  list?: List[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentsSchema: Schema<Segments> = s.object<Segments>(
  {
    ids: s.optional(s.array(s.int())),
    names: s.optional(s.array(s.string())),
    list: s.optional(s.array(s.lazy(() => listSchema))),
  },
  { additionalProperties: s.json() },
);
