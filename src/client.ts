import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { CompanyApi } from "./resources/company-api.js";
import { Enrichment } from "./resources/enrichment.js";
import { People } from "./resources/people.js";
import { Scoring } from "./resources/scoring.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Operations tagged Company across 2 of this provider's published API definitions:
 * 6sense-company-identification-api-openapi.yml, 6sense-scribe-openapi.json. Each path carries the
 * servers of the definition it was published in.
 */
export class Sense6Client {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #companyApi?: CompanyApi;
  #enrichment?: Enrichment;
  #people?: People;
  #scoring?: Scoring;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "SENSE6_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "Sense6Client/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get companyApi(): CompanyApi {
    return (this.#companyApi ??= new CompanyApi(this.#rawClient, this.#servers, this.#auth));
  }

  get enrichment(): Enrichment {
    return (this.#enrichment ??= new Enrichment(this.#rawClient, this.#servers, this.#auth));
  }

  get people(): People {
    return (this.#people ??= new People(this.#rawClient, this.#servers, this.#auth));
  }

  get scoring(): Scoring {
    return (this.#scoring ??= new Scoring(this.#rawClient, this.#servers, this.#auth));
  }
}
