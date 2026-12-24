---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, config]
---

# Config.Settings

Source: `src/Config/Settings.pudu`

The settings the server reads at start-up from `.env` (when present) and the process environment, bound and validated together.

## Interface

- `type Settings` - site URL, database URL, publishable key, digest key, report key, Search Console file name, log level and format, host, port.
- `reportKey` (`REGISTRO_REPORT_KEY`, required) - the mailbox's public key that closes every report in the browser.
- `fn load() -> Result[Settings, Str]` - binds and validates every rule, reporting all failures together.
- `fn isPublishable(key: Str) -> Bool` - true for keys starting `sb_publishable_`.
- `fn keyBytes(key: &Secret.Secret) -> Result[Bytes, Str]` - the 32 bytes of a 64-character hexadecimal digest key.

## Depends on

- Nothing inside `src/`.
- Standard library and packages: Std.App.Secret, Std.Bytes, Std.Result, PuduLangEnvironment.Binding, PuduLangEnvironment, PuduLangEnvironment.Loader, PuduLangEnvironment.Options, PuduLangEnvironment.Settings, PuduLangEnvironment.Variables, PuduLangValidator.Rule, PuduLangValidator.Rules.Number, PuduLangValidator.Rules.Text, PuduLangValidator.Validator.

## Invariants

- The publishable key is the only database key accepted; a service key is refused.
- Secret settings use `Secret.Secret` and are redacted.
- The digest key is 64 hexadecimal characters.
- The report key is a base64 public key on one line, 3072 bits or more. The private key is never in the settings.
- Log levels are verbose, debug, information, warning, error, fatal; formats are text, console, json.

## Referenced by

[[src/Api/Supabase/Gateway]] · [[src/App/Logging]] · [[src/Main]] · [[src/Services/Runtime]] · [[src/_MOC]]
