<!-- Generated file — do not edit; regenerated with the SDK. -->

# Scoring — operations

Accessor: `client.scoring` · Source: `src/resources/scoring.ts` · 1 operation · Request and error types: namespace `Scoring`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `6sense`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### score

- **Server**: `defaultScribeScoringApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `score(options?: RequestOptions): ApiPromise<ScribeResponse, Scoring.ScoreError>`
- **Wire**: `POST /v1/scoring/people`
- **Auth**: `tokenAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScribeResponse`
- **Error**: `Sense6Error` with `kind: "api"`, an instance of `Scoring.ScoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [402] `ErrorResponse` · `"errorResponse4"` [403] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ScribeResponse` | `scribeResponseSchema` | `src/models/scribe-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

