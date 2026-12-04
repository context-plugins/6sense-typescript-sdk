import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Segments6SenseEnrichmentApi = {
  ids?: number[];
  names?: string[];
  list?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segments6SenseEnrichmentApiSchema: Schema<Segments6SenseEnrichmentApi> =
  s.object<Segments6SenseEnrichmentApi>(
    {
      ids: s.optional(s.array(s.int())),
      names: s.optional(s.array(s.string())),
      list: s.optional(s.array(s.record(s.string(), s.unknown()))),
    },
    { additionalProperties: s.json() },
  );
