import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ProfileFit = {
  Strong: "Strong",
  Moderate: "Moderate",
  Weak: "Weak",
} as const;
export type ProfileFit = (typeof ProfileFit)[keyof typeof ProfileFit] | (string & {});

export const profileFitSchema: EnumSchema<ProfileFit> = s.enumOf<ProfileFit>(ProfileFit);
