# Contributing

Thank you for helping. The registry is public and every record must be right, so a change needs a clear
purpose and a public source behind every fact. Read the project wiki first. It starts at
[wiki/00-INDEX.md](wiki/00-INDEX.md), and [wiki/architecture/_MOC.md](wiki/architecture/_MOC.md) explains the
layers and the request flow.

## Before you start

- For a correction to a record, or a new breach, use the form at `/avisar` on the site. Do not open an issue or a
  pull request with the details. Breach records are published only after a check.
- For a question about security, follow [SECURITY.md](SECURITY.md). Do not open a public issue.
- For a change to the code, open an issue that says what you want to change and why.

## Branches

- `main` is the published version. Do not commit to it directly.
- `dev` is where changes are integrated.
- Open every pull request against `dev`.

## Never commit

- The private folders `supabase/`, `data/`, and `secrets/`, or a `.env` file. They hold the database definition,
  registry data, evidence, exports, backups, and keys.
- Leaked data, personal data, or a copy of a private record, in any file, test, fixture, or commit message.
- Logos or brand files that are not already in `public/assets/`.

## Sources

Every fact in a record, a text, or a test fixture needs a public source that a reader can open. Name the source
in the change. Test fixtures use invented records and invented people.

## Code rules

- Every file and every exported type starts with a header of the form `/** @Namespace.Entity.Role — intent */`.
- Every function has a `///` comment in English.
- The build has zero compiler warnings.
- No dead code: remove what nothing uses.
- A concept that has a kind is built with the Factory pattern, as in [ADR-0005](wiki/decisions/ADR-0005-kind-factories.md).
- Visible text is written in formal, neutral Spanish. Its English translation goes in `locale/en.tsv`, one line
  per text, with a tab between the two.
- Form fields are checked in the validation layer (`src/Validation/`) before a service reads them.

## Checks

Run these before you open a pull request:

    pudu check src/Main.pudu
    pudu check src/Edge.pudu
    pudu fmt --check src test

Run each test suite. The exit code of a suite is the number of passed tests, and failures are printed on standard
error.

    pudu run test/Assistant/AssistantTest.pudu
    pudu run test/Assistant/ConversationTest.pudu
    pudu run test/Assistant/InquiryTest.pudu
    pudu run test/Domain/DomainTest.pudu
    pudu run test/Feeds/FeedsTest.pudu
    pudu run test/Locale/LocaleTest.pudu
    pudu run test/Services/ServicesTest.pudu
    pudu run test/Utils/UtilsTest.pudu
    pudu run test/Validation/ValidationTest.pudu
    pudu run test/View/ViewTest.pudu
    pudu run test/Web/EnglishTest.pudu
    pudu run test/Web/SiteTest.pudu

## Commits

Make small commits, and group the changes of one purpose in one commit. Use these prefixes:

- `feat(scope): ...` for a new behavior.
- `fix(scope): ...` for a correction.
- `test(scope): ...` for tests only.
- `docs: ...` for documentation only.

Write the subject in English, in the imperative, and keep it under 72 characters.

## Licence

Contributions are accepted under the Apache License 2.0. By contributing, you agree that your change is published
under that licence. See [LICENSE](LICENSE) and [NOTICE](NOTICE). The name, marks, logos, and registry records are
not covered by the licence.
