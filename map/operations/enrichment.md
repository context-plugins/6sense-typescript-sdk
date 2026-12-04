<!-- Generated file — do not edit; regenerated with the SDK. -->

# Enrichment — operations

Accessor: `client.enrichment` · Source: `src/resources/enrichment.ts` · 2 operations · Request and error types: namespace `Enrichment`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `6sense`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### companyFirmographics

- **Server**: `default6SenseEnrichmentApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `companyFirmographics(options?: RequestOptions): ApiPromise<ScribeEnrichmentResponse, Enrichment.CompanyFirmographicsError>`
- **Wire**: `POST /v1/enrichment/company`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScribeEnrichmentResponse`
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `Enrichment.CompanyFirmographicsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [402] `ErrorResponse` · `"errorResponse4"` [403] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ScribeEnrichmentResponse` | `scribeEnrichmentResponseSchema` | `src/models/scribe-enrichment-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### enrichPeople

- **Server**: `default6SenseEnrichmentApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `enrichPeople(request: Enrichment.EnrichPeopleRequest, options?: RequestOptions): ApiPromise<EnrichmentResponse, Enrichment.EnrichPeopleError>`
- **Wire**: `POST /v2/enrichment/people`
- **Auth**: `tokenAuth`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EnrichmentResponse`
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `Enrichment.EnrichPeopleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error422"` [422] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Enrichment.EnrichPeopleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EnrichmentRequest[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EnrichmentRequest` | `enrichmentRequestSchema` | `src/models/enrichment-request.ts` |
| `EnrichmentResponse` | `enrichmentResponseSchema` | `src/models/enrichment-response.ts` |

