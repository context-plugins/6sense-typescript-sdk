import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BuyingStage = {
  Purchase: "Purchase",
  Decision: "Decision",
  Consideration: "Consideration",
  Awareness: "Awareness",
  Target: "Target",
} as const;
export type BuyingStage = (typeof BuyingStage)[keyof typeof BuyingStage] | (string & {});

export const buyingStageSchema: EnumSchema<BuyingStage> = s.enumOf<BuyingStage>(BuyingStage);
