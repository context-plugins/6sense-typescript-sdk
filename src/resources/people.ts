import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { peopleSearchRequestSchema, type PeopleSearchRequest } from "../models/people-search-request.js";
import { peopleSearchResponseSchema, type PeopleSearchResponse } from "../models/people-search-response.js";
import {
  scribeEnrichmentResponseInternalSchema,
  type ScribeEnrichmentResponse,
} from "../models/scribe-enrichment-response.js";
import { scribeResponseInternalSchema, type ScribeResponse } from "../models/scribe-response.js";
import { scribeScoreResponseSchema, type ScribeScoreResponse } from "../models/scribe-score-response.js";
import type { Servers } from "../servers.js";

export class People {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get enrichment
   *
   * @throws {@link People.GetEnrichmentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEnrichment(options?: RequestOptions): ApiPromise<ScribeEnrichmentResponse, People.GetEnrichmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default6SenseEnrichmentApi("/v2/people/enrichment"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scribeEnrichmentResponseInternalSchema },
        errorFactory: People.GetEnrichmentError,
      },
      options,
    );
  }

  /**
   * Get score
   *
   * @throws {@link People.GetScoreError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getScore(options?: RequestOptions): ApiPromise<ScribeScoreResponse, People.GetScoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default6SenseEnrichmentApi("/v2/people/score"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scribeScoreResponseSchema },
        errorFactory: People.GetScoreError,
      },
      options,
    );
  }

  /**
   * Get score and enrichment
   *
   * @throws {@link People.GetScoreAndEnrichmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getScoreAndEnrichment(
    options?: RequestOptions,
  ): ApiPromise<ScribeResponse, People.GetScoreAndEnrichmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default6SenseEnrichmentApi("/v2/people/full"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scribeResponseInternalSchema },
        errorFactory: People.GetScoreAndEnrichmentError,
      },
      options,
    );
  }

  /**
   * Get People Search Filter Dictionary
   *
   * @remarks
   * Returns valid filter values for job title, function, level, industry, and other facets.
   *
   * @returns Dictionary returned.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSearchDictionary(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default6SenseEnrichmentApi("/v2/people/search/dictionary"),
        auth: this.#auth.tokenAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Score V2
   *
   * @throws {@link People.ScoreV2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  scoreV2(options?: RequestOptions): ApiPromise<ScribeResponse, People.ScoreV2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default6SenseEnrichmentApi("/v2/people"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scribeResponseInternalSchema },
        errorFactory: People.ScoreV2Error,
      },
      options,
    );
  }

  /**
   * Search People By Company
   *
   * @remarks
   * Returns contact profiles matching the supplied domain and filters.
   *
   * @returns Search results returned.
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchPeople(
    request: People.SearchPeopleRequest,
    options?: RequestOptions,
  ): ApiPromise<PeopleSearchResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default6SenseEnrichmentApi("/v2/people/search"),
        auth: this.#auth.tokenAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: peopleSearchRequestSchema },
      },
      {
        success: { kind: "json", schema: peopleSearchResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace People {
  export class GetEnrichmentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnrichmentError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 402, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export class GetScoreError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetScoreError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 402, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export class GetScoreAndEnrichmentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetScoreAndEnrichmentError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 402, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export class ScoreV2Error extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ScoreV2Error> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 402, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type SearchPeopleRequest = {
    body: PeopleSearchRequest;
  };
}
