import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { apiKeyHeaderAuth } from "./core/auth/schemes.js";
import { environmentVariable } from "./core/runtime-environment.js";

export type AuthSchemes = {
  readonly tokenAuth: AuthScheme;
  readonly apiKey: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    tokenAuth: apiKeyHeaderAuth("tokenAuth", {
      name: "Authorization",
      secret: options.tokenAuth ?? environmentVariable("SENSE6_TOKEN_AUTH"),
    }),
    apiKey: apiKeyHeaderAuth("apiKey", {
      name: "Authorization",
      secret: options.apiKey ?? environmentVariable("SENSE6_API_KEY"),
    }),
  };
}
