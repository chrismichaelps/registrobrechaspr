---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, api]
---

# Api.Supabase.Gateway

Source: `src/Api/Supabase/Gateway.pudu`

The HTTPS client for the database functions, with its pipelines of timeouts, retries, and a circuit breaker.

## Interface

- `type Gateway = { http: Client.Client, key: Str }`; `type Mode = Read | Write`.
- `fn create(settings: &Settings.Settings) -> Result[Gateway, Str]` - pooled connections, one retry for reads, circuit breaker and timeouts.
- `fn over(send, base, key) -> Gateway` - a gateway over a given sender, for tests.
- `fn call(gateway, function, arguments, mode) -> Problem.Answer[Json.Json]`.
- `fn sent(http, request) -> Problem.Answer[Response.Response]`.
- `fn textAt`, `text`, `textOrNull`, `whole`, `truth` - JSON argument helpers.

## Depends on

- [[src/Config/Settings]] · [[src/Constants/Supabase]] · [[src/Domain/Problem]]
- Standard library and packages: Std.App.Secret, Std.Json, Std.Option, PuduLangHttpClient.Client, PuduLangHttpClient.Constants.Defaults, PuduLangHttpClient.Content, PuduLangHttpClient.Factory.Builder, PuduLangHttpClient.Factory, PuduLangHttpClient.Handler, PuduLangHttpClient.Handlers.Resilience, PuduLangHttpClient, PuduLangHttpClient.Options, PuduLangHttpClient.Request, PuduLangHttpClient.Response, PuduLangHttpClient.Transport, PuduLangResilience.CircuitBreaker, PuduLangResilience.Pipeline, PuduLangResilience.Retry, PuduLangResilience.Timeout.

## Invariants

- Only `Read` calls carry the option that allows a repeat.
- The publishable key travels in its own header, not as a bearer token.
- The key header is redacted from logs.
- Redirects are not followed; a 204 answer is `null`.
- Pooled connections are replaced after 120 seconds.

## Referenced by

[[src/Api/Registry]] · [[src/Services/Runtime]] · [[src/_MOC]]
