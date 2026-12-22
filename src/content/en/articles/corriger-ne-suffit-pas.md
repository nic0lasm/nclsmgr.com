---
titre: Patching is not enough
description: The NemesIIS flaw was exploited within days of its fix, then by a worm. What it says about bringing a server back to a safe state.
date: 2026-12-19
statut: valide
---

On 8 December, Microsoft released a fix for a critical flaw in .NET Framework, tracked as CVE-2026-142748 and nicknamed NemesIIS. It lets an unauthenticated attacker run code remotely on a Windows server hosting an ASP.NET application. On 11 December, Microsoft said the flaw was being actively exploited. On the 15th, it reported a worm using it to spread from one exposed IIS server to the next. On the 17th, CERT-FR, the French government's computer emergency response team, updated its alert to confirm it.

None of this is unusual. A serious flaw in a widely used component, a fix, then fast exploitation: the pattern is familiar. What caught my attention is a point that both Microsoft and CERT-FR stress, and that changes how the response should be managed.

## The patch closes the door, it does not take back the keys

A classic ASP.NET application relies on machine keys, used among other things to sign and encrypt some of the data exchanged with the browser. An attacker who has gained a foothold on the server can read them. With those keys in hand, the attacker no longer needs the flaw and can walk back in through the front door, even on a server that has been patched and cleaned.

CERT-FR says so plainly in its alert: in past incidents, attackers regained access to patched machines because they held valid keys. It recommends replacing them when in doubt, restarting the server so that the rotation takes effect, and provides a script to do it. Microsoft gives the same advice: if exploitation is suspected, the keys should be treated as exposed and replaced.

Microsoft also reports seeing attackers exploit NemesIIS with automated attack tools built on AI agents, then search compromised servers for the settings that hold those keys. The tool is fast, and it knows what it is looking for.

## What I ask for in a recovery plan

When I manage the response to a flaw like this one, "is it patched?" is not enough to close the matter. The plan I get approved has four separate steps, each with an owner and a proof.

- **Take inventory.** Which servers are affected, which are exposed to the Internet, which carry a critical function. Without that inventory, we fix what we know and forget the rest.
- **Patch, then check.** Apply the update, restart when the vendor requires it, and check the version actually installed rather than trusting a closed ticket.
- **Look for signs of compromise.** Keep the logs before erasing anything. A server that was exposed during the exploitation window needs to be examined, not just updated.
- **Replace the secrets.** Machine keys, service accounts, access tokens: anything an attacker could have read on a compromised server must be replaced. This is the step most often skipped, because it affects operations and requires a restart.

The fourth step has a cost: a planned outage, sometimes the loss of active sessions, coordination with the teams who run the application. That is exactly why it has to be decided and scheduled, not left to individual initiative.

## What a decision-maker can ask

A manager who does not go into the technical detail can find out where the organisation stands with three questions.

- How many Internet-facing servers run ASP.NET, and how many are patched and checked today?
- Have the ones that were exposed before the fix been examined?
- Have the machine keys and secrets on those servers been replaced, or can we explain why that is not needed?

A clear answer to the third question is the best sign that an incident has been handled all the way through.

## Sources

- [CERT-FR, alert CERTFR-2026-ALE-020 on Microsoft .NET and Windows IIS (in French)](https://cert.cyber.gouv.fr/alerte/CERTFR-2026-ALE-020)
- [Microsoft, Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance (11 December 2026, updated on the 15th)](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/)
- [Microsoft, Beyond patching: Protecting your business against AI-enabled attacks like ARTEX (11 December 2026)](https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/)
