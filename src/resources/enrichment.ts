import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { enrichmentRequestSchema, type EnrichmentRequest } from "../models/enrichment-request.js";
import { enrichmentResponseSchema, type EnrichmentResponse } from "../models/enrichment-response.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  scribeEnrichmentResponseInternalSchema,
  type ScribeEnrichmentResponse,
} from "../models/scribe-enrichment-response.js";
import type { Servers } from "../servers.js";

export class Enrichment {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Company firmographics
   *
   * @throws {@link Enrichment.CompanyFirmographicsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  companyFirmographics(
    options?: RequestOptions,
  ): ApiPromise<ScribeEnrichmentResponse, Enrichment.CompanyFirmographicsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default6SenseEnrichmentApi("/v1/enrichment/company"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scribeEnrichmentResponseInternalSchema },
        errorFactory: Enrichment.CompanyFirmographicsError,
      },
      options,
    );
  }

  /**
   * Enrich People Records
   *
   * @remarks
   * Batch enrich up to 25 contacts per request.
   *
   * @returns Enriched contacts returned.
   *
   * @throws {@link Enrichment.EnrichPeopleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enrichPeople(
    request: Enrichment.EnrichPeopleRequest,
    options?: RequestOptions,
  ): ApiPromise<EnrichmentResponse, Enrichment.EnrichPeopleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default6SenseEnrichmentApi("/v2/enrichment/people"),
        auth: this.#auth.tokenAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.array(s.lazy(() => enrichmentRequestSchema)) },
      },
      {
        success: { kind: "json", schema: enrichmentResponseSchema },
        errorFactory: Enrichment.EnrichPeopleError,
      },
      options,
    );
  }
}

export namespace Enrichment {
  export class CompanyFirmographicsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompanyFirmographicsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 402, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type EnrichPeopleRequest = {
    body: EnrichmentRequest[];
  };

  export const enrichPeopleRequestSchema: Schema<EnrichPeopleRequest> = s.lazySchema(() =>
    s.object<EnrichPeopleRequest>({
      body: s.array(s.lazy(() => enrichmentRequestSchema)).check(s.maxLength(25)),
    }),
  );

  export class EnrichPeopleError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error422", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnrichPeopleError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
