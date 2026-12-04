import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountSchema, type Account } from "./account.js";

export type SegmentAccountsResponse = {
  count?: number;
  createdAt?: string;
  accounts?: Account[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentAccountsResponseSchema: Schema<SegmentAccountsResponse> =
  s.object<SegmentAccountsResponse>(
    {
      count: s.optional(s.int()),
      createdAt: s.optional(s.string()),
      accounts: s.optional(s.array(s.lazy(() => accountSchema))),
      _keysMap: {
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
