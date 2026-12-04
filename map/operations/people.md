<!-- Generated file — do not edit; regenerated with the SDK. -->

# People — operations

Accessor: `client.people` · Source: `src/resources/people.ts` · 6 operations · Request and error types: namespace `People`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `6sense`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getEnrichment

- **Server**: `default6SenseEnrichmentApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEnrichment(options?: RequestOptions): ApiPromise<ScribeEnrichmentResponse, People.GetEnrichmentError>`
- **Wire**: `POST /v2/people/enrichment`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScribeEnrichmentResponse`
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `People.GetEnrichmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [402] `ErrorResponse` · `"errorResponse4"` [403] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ScribeEnrichmentResponse` | `scribeEnrichmentResponseSchema` | `src/models/scribe-enrichment-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getScore

- **Server**: `default6SenseEnrichmentApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getScore(options?: RequestOptions): ApiPromise<ScribeScoreResponse, People.GetScoreError>`
- **Wire**: `POST /v2/people/score`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScribeScoreResponse`
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `People.GetScoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [402] `ErrorResponse` · `"errorResponse4"` [403] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ScribeScoreResponse` | `scribeScoreResponseSchema` | `src/models/scribe-score-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getScoreAndEnrichment

- **Server**: `default6SenseEnrichmentApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getScoreAndEnrichment(options?: RequestOptions): ApiPromise<ScribeResponse, People.GetScoreAndEnrichmentError>`
- **Wire**: `POST /v2/people/full`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScribeResponse`
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `People.GetScoreAndEnrichmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [402] `ErrorResponse` · `"errorResponse4"` [403] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ScribeResponse` | `scribeResponseSchema` | `src/models/scribe-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSearchDictionary

- **Server**: `default6SenseEnrichmentApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSearchDictionary(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /v2/people/search/dictionary`
- **Auth**: `tokenAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `Sense6Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### scoreV2

- **Server**: `default6SenseEnrichmentApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `scoreV2(options?: RequestOptions): ApiPromise<ScribeResponse, People.ScoreV2Error>`
- **Wire**: `POST /v2/people`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScribeResponse`
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `People.ScoreV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [402] `ErrorResponse` · `"errorResponse4"` [403] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ScribeResponse` | `scribeResponseSchema` | `src/models/scribe-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### searchPeople

- **Server**: `default6SenseEnrichmentApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchPeople(request: People.SearchPeopleRequest, options?: RequestOptions): ApiPromise<PeopleSearchResponse, ApiError>`
- **Wire**: `POST /v2/people/search`
- **Auth**: `tokenAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PeopleSearchResponse`
- **Error**: `Sense6Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `People.SearchPeopleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PeopleSearchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PeopleSearchRequest` | `peopleSearchRequestSchema` | `src/models/people-search-request.ts` |
| `PeopleSearchResponse` | `peopleSearchResponseSchema` | `src/models/people-search-response.ts` |

