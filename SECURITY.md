# Security Policy

## Reporting a vulnerability

Do not open a public issue for a security problem. Report it privately with GitHub's private vulnerability form:

https://github.com/chrismichaelps/registrobrechaspr/security/advisories/new

Include:

- What the problem is, and what an attacker could read, change, or break.
- The address or the file where it happens, and the steps to repeat it.
- What you expected to happen, and what happened instead.
- Any change that would fix it, if you have one.

Do not include personal data in the report. If you need to show that data was exposed, describe it without copying it.

## Scope

In scope:

- Exposure of personal data.
- A way around the checks or the limits of a form.
- Script injection in a page, in a feed, or in a file the site serves.
- Reading a sealed report without its private key, or any other way to read a report the site stored.
- Access to the database beyond the functions the site names.

Out of scope:

- Attacks that send large volumes of traffic, or any test that slows the site down for others.
- Social engineering of the maintainer or of people named in the registry.
- The systems of the organizations listed in the registry. Report those to the organization.

## Testing

Test only against your own copy of the site, or with invented records. Do not use real personal data, and do not
degrade the live site.

## Supported versions

Only the published version on `main` is supported.

## How the design protects data

The security model of the site, and what it does and does not protect, is described in
[wiki/architecture/SECURITY.md](wiki/architecture/SECURITY.md).

No response time is promised.
