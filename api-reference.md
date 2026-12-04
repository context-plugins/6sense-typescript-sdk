# Reference

> Source: [Sense6Client](src/client.ts)

## CompanyApi

> Source: [CompanyApi](src/resources/company-api.ts)

<details>
<summary><code>getAccountsList(request: CompanyApi.GetAccountsListRequest, options?: RequestOptions): ApiPromise&lt;SegmentAccountsResponse, CompanyApi.GetAccountsListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.companyApi.getAccountsList({ segmentId: 1 });
  // TODO: Handle 'response' of type SegmentAccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type CompanyApi.GetAccountsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.companyApi.getAccountsList({ segmentId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SegmentAccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.companyApi.getAccountsList(request)`

- **OnSuccess**: <code>[SegmentAccountsResponse](src/models/segment-accounts-response.ts)</code>
- **OnError**: throws <code>[CompanyApi.GetAccountsListError](src/resources/company-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.companyApi.getAccountsList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SegmentAccountsResponse, CompanyApi.GetAccountsListError&gt;</code>, with `result.value` of type <code>[SegmentAccountsResponse](src/models/segment-accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccountsList1(request: CompanyApi.GetAccountsList1Request, options?: RequestOptions): ApiPromise&lt;SegmentAccountsResponse, CompanyApi.GetAccountsList1Error&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.companyApi.getAccountsList1({ segmentId: 1 });
  // TODO: Handle 'response' of type SegmentAccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type CompanyApi.GetAccountsList1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.companyApi.getAccountsList1({ segmentId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SegmentAccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>segmentId</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.companyApi.getAccountsList1(request)`

- **OnSuccess**: <code>[SegmentAccountsResponse](src/models/segment-accounts-response.ts)</code>
- **OnError**: throws <code>[CompanyApi.GetAccountsList1Error](src/resources/company-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.companyApi.getAccountsList1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SegmentAccountsResponse, CompanyApi.GetAccountsList1Error&gt;</code>, with `result.value` of type <code>[SegmentAccountsResponse](src/models/segment-accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCompanyDetails(request: CompanyApi.GetCompanyDetailsRequest, options?: RequestOptions): ApiPromise&lt;CompanyDetailsResponse, CompanyApi.GetCompanyDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Identify a company from an IP address. Returns firmographics, scoring, buying stage, profile fit, and segment membership.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.companyApi.getCompanyDetails({ ip: "some example string" });
  // TODO: Handle 'response' of type CompanyDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type CompanyApi.GetCompanyDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.companyApi.getCompanyDetails({ ip: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CompanyDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ip</code> | <code>string</code> | Visitor IP address (IPv4 or IPv6). |
| <code>epsilonCookie?</code> | <code>string</code> | 6sense visitor tracking cookie. |
| <code>x6SCustomId?</code> | <code>string</code> | Custom client-supplied identifier for tracking. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.companyApi.getCompanyDetails(request)`

- **OnSuccess**: <code>[CompanyDetailsResponse](src/models/company-details-response.ts)</code>
- **OnError**: throws <code>[CompanyApi.GetCompanyDetailsError](src/resources/company-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.companyApi.getCompanyDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CompanyDetailsResponse, CompanyApi.GetCompanyDetailsError&gt;</code>, with `result.value` of type <code>[CompanyDetailsResponse](src/models/company-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProductsList(options?: RequestOptions): ApiPromise&lt;ProductResponse, CompanyApi.GetProductsListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.companyApi.getProductsList();
  // TODO: Handle 'response' of type ProductResponse
} catch (err) {
  // TODO: Handle 'err' of type CompanyApi.GetProductsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.companyApi.getProductsList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProductResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.companyApi.getProductsList()`

- **OnSuccess**: <code>[ProductResponse](src/models/product-response.ts)</code>
- **OnError**: throws <code>[CompanyApi.GetProductsListError](src/resources/company-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.companyApi.getProductsList().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProductResponse, CompanyApi.GetProductsListError&gt;</code>, with `result.value` of type <code>[ProductResponse](src/models/product-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSegments(options?: RequestOptions): ApiPromise&lt;OrgToSegmentsResponse, CompanyApi.GetSegmentsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.companyApi.getSegments();
  // TODO: Handle 'response' of type OrgToSegmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type CompanyApi.GetSegmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.companyApi.getSegments().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type OrgToSegmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.companyApi.getSegments()`

- **OnSuccess**: <code>[OrgToSegmentsResponse](src/models/org-to-segments-response.ts)</code>
- **OnError**: throws <code>[CompanyApi.GetSegmentsError](src/resources/company-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.companyApi.getSegments().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;OrgToSegmentsResponse, CompanyApi.GetSegmentsError&gt;</code>, with `result.value` of type <code>[OrgToSegmentsResponse](src/models/org-to-segments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSegments1(options?: RequestOptions): ApiPromise&lt;OrgToSegmentsResponse, CompanyApi.GetSegments1Error&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.companyApi.getSegments1();
  // TODO: Handle 'response' of type OrgToSegmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type CompanyApi.GetSegments1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.companyApi.getSegments1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type OrgToSegmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.companyApi.getSegments1()`

- **OnSuccess**: <code>[OrgToSegmentsResponse](src/models/org-to-segments-response.ts)</code>
- **OnError**: throws <code>[CompanyApi.GetSegments1Error](src/resources/company-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.companyApi.getSegments1().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;OrgToSegmentsResponse, CompanyApi.GetSegments1Error&gt;</code>, with `result.value` of type <code>[OrgToSegmentsResponse](src/models/org-to-segments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>validateSegment(options?: RequestOptions): ApiPromise&lt;undefined, CompanyApi.ValidateSegmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.companyApi.validateSegment();
} catch (err) {
  // TODO: Handle 'err' of type CompanyApi.ValidateSegmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.companyApi.validateSegment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.companyApi.validateSegment()`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CompanyApi.ValidateSegmentError](src/resources/company-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.companyApi.validateSegment().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CompanyApi.ValidateSegmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Enrichment

> Source: [Enrichment](src/resources/enrichment.ts)

<details>
<summary><code>companyFirmographics(options?: RequestOptions): ApiPromise&lt;ScribeEnrichmentResponse, Enrichment.CompanyFirmographicsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.enrichment.companyFirmographics();
  // TODO: Handle 'response' of type ScribeEnrichmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Enrichment.CompanyFirmographicsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.enrichment.companyFirmographics().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScribeEnrichmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.enrichment.companyFirmographics()`

- **OnSuccess**: <code>[ScribeEnrichmentResponse](src/models/scribe-enrichment-response.ts)</code>
- **OnError**: throws <code>[Enrichment.CompanyFirmographicsError](src/resources/enrichment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.enrichment.companyFirmographics().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScribeEnrichmentResponse, Enrichment.CompanyFirmographicsError&gt;</code>, with `result.value` of type <code>[ScribeEnrichmentResponse](src/models/scribe-enrichment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enrichPeople(request: Enrichment.EnrichPeopleRequest, options?: RequestOptions): ApiPromise&lt;EnrichmentResponse, Enrichment.EnrichPeopleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Batch enrich up to 25 contacts per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.enrichment.enrichPeople({ body: [{}] });
  // TODO: Handle 'response' of type EnrichmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Enrichment.EnrichPeopleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.enrichment.enrichPeople({ body: [{}] }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EnrichmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[EnrichmentRequest](src/models/enrichment-request.ts)[]</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.enrichment.enrichPeople(request)`

- **OnSuccess**: <code>[EnrichmentResponse](src/models/enrichment-response.ts)</code>
- **OnError**: throws <code>[Enrichment.EnrichPeopleError](src/resources/enrichment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.enrichment.enrichPeople(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EnrichmentResponse, Enrichment.EnrichPeopleError&gt;</code>, with `result.value` of type <code>[EnrichmentResponse](src/models/enrichment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## People

> Source: [People](src/resources/people.ts)

<details>
<summary><code>getEnrichment(options?: RequestOptions): ApiPromise&lt;ScribeEnrichmentResponse, People.GetEnrichmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.people.getEnrichment();
  // TODO: Handle 'response' of type ScribeEnrichmentResponse
} catch (err) {
  // TODO: Handle 'err' of type People.GetEnrichmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.people.getEnrichment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScribeEnrichmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.people.getEnrichment()`

- **OnSuccess**: <code>[ScribeEnrichmentResponse](src/models/scribe-enrichment-response.ts)</code>
- **OnError**: throws <code>[People.GetEnrichmentError](src/resources/people.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.people.getEnrichment().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScribeEnrichmentResponse, People.GetEnrichmentError&gt;</code>, with `result.value` of type <code>[ScribeEnrichmentResponse](src/models/scribe-enrichment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getScore(options?: RequestOptions): ApiPromise&lt;ScribeScoreResponse, People.GetScoreError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.people.getScore();
  // TODO: Handle 'response' of type ScribeScoreResponse
} catch (err) {
  // TODO: Handle 'err' of type People.GetScoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.people.getScore().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScribeScoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.people.getScore()`

- **OnSuccess**: <code>[ScribeScoreResponse](src/models/scribe-score-response.ts)</code>
- **OnError**: throws <code>[People.GetScoreError](src/resources/people.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.people.getScore().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScribeScoreResponse, People.GetScoreError&gt;</code>, with `result.value` of type <code>[ScribeScoreResponse](src/models/scribe-score-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getScoreAndEnrichment(options?: RequestOptions): ApiPromise&lt;ScribeResponse, People.GetScoreAndEnrichmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.people.getScoreAndEnrichment();
  // TODO: Handle 'response' of type ScribeResponse
} catch (err) {
  // TODO: Handle 'err' of type People.GetScoreAndEnrichmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.people.getScoreAndEnrichment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScribeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.people.getScoreAndEnrichment()`

- **OnSuccess**: <code>[ScribeResponse](src/models/scribe-response.ts)</code>
- **OnError**: throws <code>[People.GetScoreAndEnrichmentError](src/resources/people.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.people.getScoreAndEnrichment().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScribeResponse, People.GetScoreAndEnrichmentError&gt;</code>, with `result.value` of type <code>[ScribeResponse](src/models/scribe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSearchDictionary(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns valid filter values for job title, function, level, industry, and other facets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.people.getSearchDictionary();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.people.getSearchDictionary().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.people.getSearchDictionary()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.people.getSearchDictionary().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>scoreV2(options?: RequestOptions): ApiPromise&lt;ScribeResponse, People.ScoreV2Error&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.people.scoreV2();
  // TODO: Handle 'response' of type ScribeResponse
} catch (err) {
  // TODO: Handle 'err' of type People.ScoreV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.people.scoreV2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScribeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.people.scoreV2()`

- **OnSuccess**: <code>[ScribeResponse](src/models/scribe-response.ts)</code>
- **OnError**: throws <code>[People.ScoreV2Error](src/resources/people.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.people.scoreV2().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScribeResponse, People.ScoreV2Error&gt;</code>, with `result.value` of type <code>[ScribeResponse](src/models/scribe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchPeople(request: People.SearchPeopleRequest, options?: RequestOptions): ApiPromise&lt;PeopleSearchResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns contact profiles matching the supplied domain and filters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.people.searchPeople({ body: { domain: "some example string" } });
  // TODO: Handle 'response' of type PeopleSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.people.searchPeople({ body: { domain: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PeopleSearchResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[PeopleSearchRequest](src/models/people-search-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.people.searchPeople(request)`

- **OnSuccess**: <code>[PeopleSearchResponse](src/models/people-search-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.people.searchPeople(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PeopleSearchResponse, ApiError&gt;</code>, with `result.value` of type <code>[PeopleSearchResponse](src/models/people-search-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Scoring

> Source: [Scoring](src/resources/scoring.ts)

<details>
<summary><code>score(options?: RequestOptions): ApiPromise&lt;ScribeResponse, Scoring.ScoreError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scoring.score();
  // TODO: Handle 'response' of type ScribeResponse
} catch (err) {
  // TODO: Handle 'err' of type Scoring.ScoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scoring.score().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScribeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scoring.score()`

- **OnSuccess**: <code>[ScribeResponse](src/models/scribe-response.ts)</code>
- **OnError**: throws <code>[Scoring.ScoreError](src/resources/scoring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scoring.score().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScribeResponse, Scoring.ScoreError&gt;</code>, with `result.value` of type <code>[ScribeResponse](src/models/scribe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Sense6Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

