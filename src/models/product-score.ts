import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buyingStageSchema, type BuyingStage } from "./buying-stage.js";
import { profileFitSchema, type ProfileFit } from "./profile-fit.js";

export type ProductScore = {
  product?: string;
  productDisplayName?: string;
  is6Qa?: boolean;
  intentScore?: number;
  buyingStage?: BuyingStage;
  profileScore?: number;
  profileFit?: ProfileFit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productScoreSchema: Schema<ProductScore> = s.object<ProductScore>(
  {
    product: s.optional(s.string()),
    productDisplayName: s.optional(s.string()),
    is6Qa: s.optional(s.boolean()),
    intentScore: s.optional(s.int()),
    buyingStage: s.optional(s.lazy(() => buyingStageSchema)),
    profileScore: s.optional(s.int()),
    profileFit: s.optional(s.lazy(() => profileFitSchema)),
    _keysMap: {
      productDisplayName: "product_display_name",
      is6Qa: "is_6qa",
      intentScore: "intent_score",
      buyingStage: "buying_stage",
      profileScore: "profile_score",
      profileFit: "profile_fit",
    },
  },
  { additionalProperties: s.json() },
);
