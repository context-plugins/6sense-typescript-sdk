import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  companyDetailsResponseSchema,
  type CompanyDetailsResponse,
} from "../models/company-details-response.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  orgToSegmentsResponseSchema,
  type OrgToSegmentsResponse,
} from "../models/org-to-segments-response.js";
import { productResponseSchema, type ProductResponse } from "../models/product-response.js";
import {
  segmentAccountsResponseSchema,
  type SegmentAccountsResponse,
} from "../models/segment-accounts-response.js";
import type { Servers } from "../servers.js";

export class CompanyApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get accounts list
   *
   * @throws {@link CompanyApi.GetAccountsListError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getAccountsList(
    request: CompanyApi.GetAccountsListRequest,
    options?: RequestOptions,
  ): ApiPromise<SegmentAccountsResponse, CompanyApi.GetAccountsListError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/company/v1/segment/{segment_id}"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "segment_id", value: request.segmentId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: segmentAccountsResponseSchema },
        errorFactory: CompanyApi.GetAccountsListError,
      },
      options,
    );
  }

  /**
   * Get accounts list 1
   *
   * @throws {@link CompanyApi.GetAccountsList1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getAccountsList1(
    request: CompanyApi.GetAccountsList1Request,
    options?: RequestOptions,
  ): ApiPromise<SegmentAccountsResponse, CompanyApi.GetAccountsList1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/company/segment/{segment_id}"),
        auth: this.#auth.apiKey,
        pathParams: [{ name: "segment_id", value: request.segmentId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: segmentAccountsResponseSchema },
        errorFactory: CompanyApi.GetAccountsList1Error,
      },
      options,
    );
  }

  /**
   * Get Company Details By IP
   *
   * @remarks
   * Identify a company from an IP address. Returns firmographics, scoring, buying stage, profile
   * fit, and segment membership.
   *
   * @returns Company identified.
   *
   * @throws {@link CompanyApi.GetCompanyDetailsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompanyDetails(
    request: CompanyApi.GetCompanyDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<CompanyDetailsResponse, CompanyApi.GetCompanyDetailsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v3/company/details"),
        auth: this.#auth.tokenAuth,
        pathParams: [],
        query: [{ name: "ip", value: request.ip, schema: s.string() }],
        headers: [
          { name: "EpsilonCookie", value: request.epsilonCookie, schema: s.optional(s.string()) },
          { name: "X-6s-CustomID", value: request.x6SCustomId, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: companyDetailsResponseSchema },
        errorFactory: CompanyApi.GetCompanyDetailsError,
      },
      options,
    );
  }

  /**
   * Get products list
   *
   * @throws {@link CompanyApi.GetProductsListError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProductsList(options?: RequestOptions): ApiPromise<ProductResponse, CompanyApi.GetProductsListError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/company/products"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: productResponseSchema },
        errorFactory: CompanyApi.GetProductsListError,
      },
      options,
    );
  }

  /**
   * Get segments
   *
   * @throws {@link CompanyApi.GetSegmentsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getSegments(options?: RequestOptions): ApiPromise<OrgToSegmentsResponse, CompanyApi.GetSegmentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/company/v1/segments"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: orgToSegmentsResponseSchema },
        errorFactory: CompanyApi.GetSegmentsError,
      },
      options,
    );
  }

  /**
   * Get segments 1
   *
   * @throws {@link CompanyApi.GetSegments1Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getSegments1(options?: RequestOptions): ApiPromise<OrgToSegmentsResponse, CompanyApi.GetSegments1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/company/segments"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: orgToSegmentsResponseSchema },
        errorFactory: CompanyApi.GetSegments1Error,
      },
      options,
    );
  }

  /**
   * Validate segment
   *
   * @throws {@link CompanyApi.ValidateSegmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Sense6Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  validateSegment(options?: RequestOptions): ApiPromise<undefined, CompanyApi.ValidateSegmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/company/validate_access/segments"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CompanyApi.ValidateSegmentError,
      },
      options,
    );
  }
}

export namespace CompanyApi {
  export type GetAccountsListRequest = {
    segmentId: number;
  };

  export class GetAccountsListError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountsListError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 402, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetAccountsList1Request = {
    segmentId: number;
  };

  export class GetAccountsList1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountsList1Error> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 402, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetCompanyDetailsRequest = {
    /** Visitor IP address (IPv4 or IPv6). */
    ip: string;
    /** 6sense visitor tracking cookie. */
    epsilonCookie?: string;
    /** Custom client-supplied identifier for tracking. */
    x6SCustomId?: string;
  };

  export class GetCompanyDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompanyDetailsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export class GetProductsListError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProductsListError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 402, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export class GetSegmentsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSegmentsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 402, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export class GetSegments1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSegments1Error> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 402, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export class ValidateSegmentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ValidateSegmentError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 402, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
