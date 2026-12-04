import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProductScore6SensePeopleApi = {
  product?: string;
  companyIntentScore?: number;
  companyBuyingStage?: string;
  companyProfileScore?: number;
  companyProfileFit?: string;
  contactIntentScore?: number;
  contactGrade?: string;
  contactProfileScore?: number;
  contactProfileFit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productScore6SensePeopleApiSchema: Schema<ProductScore6SensePeopleApi> =
  s.object<ProductScore6SensePeopleApi>(
    {
      product: s.optional(s.string()),
      companyIntentScore: s.optional(s.int()),
      companyBuyingStage: s.optional(s.string()),
      companyProfileScore: s.optional(s.int()),
      companyProfileFit: s.optional(s.string()),
      contactIntentScore: s.optional(s.int()),
      contactGrade: s.optional(s.string()),
      contactProfileScore: s.optional(s.int()),
      contactProfileFit: s.optional(s.string()),
      _keysMap: {
        companyIntentScore: "company_intent_score",
        companyBuyingStage: "company_buying_stage",
        companyProfileScore: "company_profile_score",
        companyProfileFit: "company_profile_fit",
        contactIntentScore: "contact_intent_score",
        contactGrade: "contact_grade",
        contactProfileScore: "contact_profile_score",
        contactProfileFit: "contact_profile_fit",
      },
    },
    { additionalProperties: s.json() },
  );
