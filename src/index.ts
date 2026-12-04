export { Sense6Client } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { CompanyApi } from "./resources/company-api.js";
export { Enrichment } from "./resources/enrichment.js";
export { People } from "./resources/people.js";
export { Scoring } from "./resources/scoring.js";

export { accountSchema, type Account } from "./models/account.js";
export { BuyingStage, buyingStageSchema } from "./models/buying-stage.js";
export { companySchema, type Company } from "./models/company.js";
export {
  companyDetailsResponseSchema,
  type CompanyDetailsResponse,
} from "./models/company-details-response.js";
export { CompanyMatch, companyMatchSchema } from "./models/company-match.js";
export {
  company6SenseEnrichmentApiSchema,
  type Company6SenseEnrichmentApi,
} from "./models/company6-sense-enrichment-api.js";
export { Confidence, confidenceSchema } from "./models/confidence.js";
export { educationSchema, type Education } from "./models/education.js";
export { EmailConfidence, emailConfidenceSchema } from "./models/email-confidence.js";
export { enrichedContactSchema, type EnrichedContact } from "./models/enriched-contact.js";
export { enrichmentRequestSchema, type EnrichmentRequest } from "./models/enrichment-request.js";
export { enrichmentResponseSchema, type EnrichmentResponse } from "./models/enrichment-response.js";
export { errorResponseSchema, type ErrorResponse } from "./models/error-response.js";
export { errorResponseErrorSchema, type ErrorResponseError } from "./models/error-response-error.js";
export { firmographsSchema, type Firmographs } from "./models/firmographs.js";
export { industryV2Schema, type IndustryV2 } from "./models/industry-v2.js";
export { listSchema, type List } from "./models/list.js";
export {
  orgToSegmentsResponseSchema,
  type OrgToSegmentsResponse,
} from "./models/org-to-segments-response.js";
export { peopleSearchRequestSchema, type PeopleSearchRequest } from "./models/people-search-request.js";
export { peopleSearchResponseSchema, type PeopleSearchResponse } from "./models/people-search-response.js";
export { personSummarySchema, type PersonSummary } from "./models/person-summary.js";
export { productResponseSchema, type ProductResponse } from "./models/product-response.js";
export { productScoreSchema, type ProductScore } from "./models/product-score.js";
export {
  productScore6SensePeopleApiSchema,
  type ProductScore6SensePeopleApi,
} from "./models/product-score6-sense-people-api.js";
export { ProfileFit, profileFitSchema } from "./models/profile-fit.js";
export {
  scribeEnrichmentResponseSchema,
  type ScribeEnrichmentResponse,
} from "./models/scribe-enrichment-response.js";
export { scribeResponseSchema, type ScribeResponse } from "./models/scribe-response.js";
export { scribeScoreResponseSchema, type ScribeScoreResponse } from "./models/scribe-score-response.js";
export {
  segmentAccountsResponseSchema,
  type SegmentAccountsResponse,
} from "./models/segment-accounts-response.js";
export { segmentsSchema, type Segments } from "./models/segments.js";
export {
  segments6SenseEnrichmentApiSchema,
  type Segments6SenseEnrichmentApi,
} from "./models/segments6-sense-enrichment-api.js";

export {
  CoreError as Sense6Error,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
