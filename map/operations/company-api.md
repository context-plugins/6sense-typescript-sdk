<!-- Generated file — do not edit; regenerated with the SDK. -->

# CompanyApi — operations

Accessor: `client.companyApi` · Source: `src/resources/company-api.ts` · 7 operations · Request and error types: namespace `CompanyApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `6sense`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAccountsList

- **Signature**: `getAccountsList(request: CompanyApi.GetAccountsListRequest, options?: RequestOptions): ApiPromise<SegmentAccountsResponse, CompanyApi.GetAccountsListError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /company/v1/segment/{segment_id}`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SegmentAccountsResponse`
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `CompanyApi.GetAccountsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [402] `ErrorResponse` · `"errorResponse4"` [403] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CompanyApi.GetAccountsListRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `segmentId` | `path` | `segment_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SegmentAccountsResponse` | `segmentAccountsResponseSchema` | `src/models/segment-accounts-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getAccountsList1

- **Signature**: `getAccountsList1(request: CompanyApi.GetAccountsList1Request, options?: RequestOptions): ApiPromise<SegmentAccountsResponse, CompanyApi.GetAccountsList1Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /v1/company/segment/{segment_id}`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SegmentAccountsResponse`
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `CompanyApi.GetAccountsList1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [402] `ErrorResponse` · `"errorResponse4"` [403] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CompanyApi.GetAccountsList1Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `segmentId` | `path` | `segment_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SegmentAccountsResponse` | `segmentAccountsResponseSchema` | `src/models/segment-accounts-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getCompanyDetails

- **Signature**: `getCompanyDetails(request: CompanyApi.GetCompanyDetailsRequest, options?: RequestOptions): ApiPromise<CompanyDetailsResponse, CompanyApi.GetCompanyDetailsError>`
- **Wire**: `GET /v3/company/details`
- **Auth**: `tokenAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompanyDetailsResponse`
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `CompanyApi.GetCompanyDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CompanyApi.GetCompanyDetailsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `ip` | `query` | — | `string` | yes |
| `epsilonCookie` | `header` | `EpsilonCookie` | `string` | no |
| `x6SCustomId` | `header` | `X-6s-CustomID` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompanyDetailsResponse` | `companyDetailsResponseSchema` | `src/models/company-details-response.ts` |

### getProductsList

- **Signature**: `getProductsList(options?: RequestOptions): ApiPromise<ProductResponse, CompanyApi.GetProductsListError>`
- **Wire**: `GET /v1/company/products`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProductResponse`
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `CompanyApi.GetProductsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [402] `ErrorResponse` · `"errorResponse4"` [403] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ProductResponse` | `productResponseSchema` | `src/models/product-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSegments

- **Signature**: `getSegments(options?: RequestOptions): ApiPromise<OrgToSegmentsResponse, CompanyApi.GetSegmentsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /company/v1/segments`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `OrgToSegmentsResponse`
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `CompanyApi.GetSegmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [402] `ErrorResponse` · `"errorResponse4"` [403] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `OrgToSegmentsResponse` | `orgToSegmentsResponseSchema` | `src/models/org-to-segments-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSegments1

- **Signature**: `getSegments1(options?: RequestOptions): ApiPromise<OrgToSegmentsResponse, CompanyApi.GetSegments1Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /v1/company/segments`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `OrgToSegmentsResponse`
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `CompanyApi.GetSegments1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [402] `ErrorResponse` · `"errorResponse4"` [403] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `OrgToSegmentsResponse` | `orgToSegmentsResponseSchema` | `src/models/org-to-segments-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### validateSegment

- **Signature**: `validateSegment(options?: RequestOptions): ApiPromise<undefined, CompanyApi.ValidateSegmentError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /v1/company/validate_access/segments`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `CompanyApi.ValidateSegmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [402] `ErrorResponse` · `"errorResponse4"` [403] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

