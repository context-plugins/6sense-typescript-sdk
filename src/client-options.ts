import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * Token-based auth. Format: `Token <api_token>`.
   *
   * @remarks
   * Unset, it is read from `SENSE6_TOKEN_AUTH`.
   */
  readonly tokenAuth?: SecretProvider | undefined;
  /** Unset, it is read from `SENSE6_API_KEY`. */
  readonly apiKey?: SecretProvider | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    /** 6sense Epsilon Production */
    default?: {
      baseUrl?: string;
    };
    /** 6sense Epsilon Production */
    default6SenseEnrichmentApi?: {
      baseUrl?: string;
    };
    /** 6sense Epsilon Production */
    defaultScribeScoringApi?: {
      baseUrl?: string;
      /** @default "www.example.com" */
      defaultHost?: string;
    };
  };
};
