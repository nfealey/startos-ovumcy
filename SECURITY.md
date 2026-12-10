# Security Policy

## Supported Versions

Security updates are provided for the latest release of the current major series (2.x).
The 1.x series is end‑of‑life: it receives no further fixes, and an install still on it
should upgrade.

| Version | Supported |
| ------- | --------- |
| 2.x     | ✅ latest release only |
| 1.x     | ❌ end‑of‑life, upgrade to 2.x |
| < 1.0   | ❌ |

The upstream project – **ovumcy/ovumcy-web** – maintains its own full security policy here: https://github.com/ovumcy/ovumcy-web/blob/main/SECURITY.md

## Reporting a Vulnerability

Please **do not open a public issue** for a security problem. Use GitHub’s private
vulnerability reporting, which keeps the report visible only to you and the maintainers:

- **Preferred:** open <https://github.com/nfealey/startos-ovumcy/security/advisories/new>
  directly, or go to the **Security** tab of this repository and select
  **Report a vulnerability**. You must be signed in to GitHub to use this form.
- **If you cannot use the form** (for example, no GitHub account), email
  **nfealey@protonmail.com** with a subject line beginning `[SECURITY]`. Plain email is not
  encrypted, so keep the initial message to a summary and say whether you need a secure
  channel for details.

If you prefer to encrypt, this mailbox has a published OpenPGP key (Ed25519/Cv25519):

- Fingerprint: `6C20 7D73 B178 2FA8 E183  CA2A DEB0 A2AB 9FC2 357D`
- Fetch it:
  `curl 'https://api.protonmail.ch/pks/lookup?op=get&search=nfealey%40protonmail.com'`
  and check the fingerprint above before you send. Mail between two Proton accounts is
  encrypted end‑to‑end without any setup.

Not sure whether the bug is here or upstream? Report it here and we will route it to the
right place. This
repository packages **ovumcy/ovumcy-web** for StartOS, so issues in the web application
itself are usually fixed upstream (use that project's policy and its address,
**security@ovumcy.com**); issues in the manifest, actions, backup configuration or the
container image are handled here at the address above.

Include:

- A clear description of the issue and its impact
- Reproduction steps or a proof‑of‑concept
- Affected version(s) and configuration details — the package version shown on the
  service page in StartOS, your StartOS version, and any relevant settings
- Any suggested fix or mitigation (if you have one)

Please use test data in screenshots and proof‑of‑concepts, not real account or health
data, and never paste credentials, recovery codes, session tokens or webhook secrets
into a report.

## What to Expect

- **Acknowledgement** within 3 business days
- **Triage** and decision on acceptance within 7 days
- **Fix or mitigation** released within 30 days of acceptance (time may vary with complexity)
- **Disclosure** through a GitHub Security Advisory, with a CVE requested from GitHub where
  one is warranted
- **Coordinated timing:** we ask for up to 90 days before public disclosure, or sooner if a
  fix ships, and we will agree the date with you
- Crediting the researcher in the advisory, if desired

## No Bug Bounty

Reports are handled and credited, but there is no monetary reward. Please do not report
expecting one.

## Good‑Faith Research

We will not pursue action against researchers who act in good faith: report promptly,
avoid privacy violations, data destruction or service disruption, and keep to the
disclosure timeline above.

Test only against an instance you own or operate, or one you have explicit permission to
test. Do not probe other people's installations — this service is often reachable on a LAN
or over Tor — and do not access, alter or keep other users' data beyond what is needed to
demonstrate the issue.

## Out of Scope

- Known issues in third‑party dependencies (report upstream)
- Automated scanner findings without a demonstrated impact
- Social‑engineering or physical‑access attacks
