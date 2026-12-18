# Security Policy

This policy covers the **Ovumcy** StartOS package: the code in this repository, any patches
it carries, and how it configures and runs Ovumcy. A vulnerability in Ovumcy itself belongs
with its upstream project, **ovumcy/ovumcy-web**, which keeps its own policy at
<https://github.com/ovumcy/ovumcy-web/blob/main/SECURITY.md> and takes reports at
security@ovumcy.com. That address reaches the upstream project, not the maintainer of this
package; a flaw in the packaging itself belongs here.

## Reporting a vulnerability

Email your report privately, never in a public issue, pull request or discussion:

- **Email:** nfealey@protonmail.com, with `[SECURITY]` at the start of the subject. Plain
  email is not encrypted, so a first message can be a summary; say if you need a secure
  channel for details. This address has a published OpenPGP key if you would rather
  encrypt:
  - Fingerprint: `6C20 7D73 B178 2FA8 E183  CA2A DEB0 A2AB 9FC2 357D`
  - Location:
    `curl 'https://api.protonmail.ch/pks/lookup?op=get&search=nfealey%40protonmail.com'`,
    or exported from Proton Mail under Settings → Encryption and keys. Check the
    fingerprint above before you send.
- **GitHub private vulnerability reporting:**
  <https://github.com/nfealey/startos-ovumcy/security/advisories/new> (requires a signed-in
  GitHub account). That form is on the maintainer's own repository. A private report filed
  against this repository reaches Start9's admins, never the package maintainer.

Not sure which side it is? Report it here and we will forward it upstream if it belongs
there.

Include:

- The package version exactly as StartOS shows it, such as `2.3.0:0`, and the StartOS
  version it ran on.
- What an attacker gains, and what access they need to start.
- Steps to reproduce, ideally from a fresh install.
- Whether you want credit in the release notes, and the name to use.

Please use test data in screenshots and proof-of-concepts, not real account or health data,
and never paste credentials, recovery codes, session tokens or webhook secrets into a
report.

## What to expect

- Acknowledgement within 3 business days, then triage and a decision on acceptance within 7.
- A fix or mitigation within 30 days of acceptance, depending on complexity.
- Disclosure through a GitHub Security Advisory, with a CVE requested from GitHub where one
  is warranted, on a 90-day window agreed with you.
- Credit in the advisory if you want it. There is no monetary reward.

## Supported versions

Security updates are provided for the latest release of the current major series (2.x). The
1.x series is end-of-life and receives no further fixes.

| Version | Supported |
| ------- | --------- |
| 2.x     | ✅ latest release only |
| 1.x     | ❌ end-of-life, upgrade to 2.x |
| < 1.0   | ❌ |

## Out of scope

- Known issues in third-party dependencies (report to that project)
- Automated scanner findings without a demonstrated impact
- Social-engineering or physical-access attacks

## Good-faith research

We will not pursue action against researchers who act in good faith: report promptly, avoid
privacy violations, data destruction or service disruption, and keep to the disclosure
timeline above. Test only an instance you own or operate, or one you have permission to test
— this service is often reachable on a LAN or over Tor — and do not access, alter or keep
other users' data beyond what is needed to demonstrate the issue.
