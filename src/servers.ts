import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  default6SenseEnrichmentApi: (subPath: string) => UrlTemplate;
  defaultScribeScoringApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: { baseUrl: s.of(s.defaulted(s.string(), "https://epsilon.6sense.com")) },
  default6SenseEnrichmentApi: { baseUrl: s.of(s.defaulted(s.string(), "https://api.6sense.com")) },
  defaultScribeScoringApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://{defaultHost}")),
    defaultHost: s.of(s.defaulted(s.string(), "www.example.com")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    default6SenseEnrichmentApi: resolveBaseUrl(default6SenseEnrichmentApiServer(options)),
    defaultScribeScoringApi: resolveBaseUrl(defaultScribeScoringApiServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    default6SenseEnrichmentApi: (subPath) => ({ baseUrl: base.default6SenseEnrichmentApi, subPath }),
    defaultScribeScoringApi: (subPath) => ({ baseUrl: base.defaultScribeScoringApi, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return { baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl) };
}

function default6SenseEnrichmentApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default6SenseEnrichmentApi.baseUrl.decode(
      options.serverOptions?.default6SenseEnrichmentApi?.baseUrl,
    ),
  };
}

function defaultScribeScoringApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultScribeScoringApi.baseUrl.decode(
      options.serverOptions?.defaultScribeScoringApi?.baseUrl,
    ),
    variables: {
      defaultHost: serverSchemas.defaultScribeScoringApi.defaultHost.decode(
        options.serverOptions?.defaultScribeScoringApi?.defaultHost,
      ),
    },
  };
}
