---
titre: Patching is not enough
description: Two critical .NET and IIS flaws were exploited as soon as they were fixed, one of them by a worm. What they say about bringing a server back to a safe state.
date: 2026-12-19
statut: valide
---

In early December, Microsoft fixed two critical flaws affecting Windows web servers. The first, CVE-2026-142748, nicknamed NemesIIS, is in .NET Framework: it lets an unauthenticated attacker run code remotely on a server hosting an ASP.NET application. Its fix came out on 8 December. The second, CVE-2026-105519, affects IIS itself and received an out-of-band fix on 10 December. Microsoft says both are being actively exploited.

On 15 December, Microsoft reported a worm that exploits NemesIIS to spread from one exposed IIS server to the next. On the 17th, CERT-FR, the French government's computer emergency response team, updated its alert to confirm it.

A serious flaw, a fix, then fast exploitation: the pattern is familiar. Two points in these alerts are still worth dwelling on, because they change how the response should be managed.

## Two patches, and a real restart

The two fixes are separate: the IIS update does not include the .NET Framework one, and both must be installed wherever they apply. Above all, Microsoft states that restarting IIS or recycling application pools is not enough. The server is only protected once Windows has been fully restarted.

That detail has practical consequences. A full restart of a production server has to be scheduled, agreed with the teams who run it, and takes the service down for a few minutes. Until it happens, the patch is installed but the server is still vulnerable.

## The patch closes the door, it does not take back the keys

A classic ASP.NET application relies on machine keys, used among other things to sign and encrypt some of the data exchanged with the browser. An attacker who has gained a foothold on the server can read them. With those keys in hand, the attacker no longer needs the flaw and can walk back in through the front door, even on a server that has been patched and cleaned.

CERT-FR says so plainly in its alert: in past incidents, attackers regained access to patched machines because they held valid keys. It recommends replacing them when in doubt, restarting the server so that the rotation takes effect, and provides a script to do it. Microsoft gives the same advice: if exploitation is suspected, the keys should be treated as exposed and replaced.

Microsoft also reports seeing attackers exploit NemesIIS with automated attack tools built on AI agents, then search compromised servers for the settings that hold those keys. The tool is fast, and it knows what it is looking for.

## What a recovery plan should include

Faced with a flaw like this, "is it patched?" is not enough to close the matter. I recommend a plan with four separate steps, each with an owner and a proof.

- **Take inventory.** Which servers are affected, which are exposed to the Internet, which carry a critical function. Without that inventory, we fix what we know and forget the rest.
- **Patch, restart, check.** Install every applicable fix, fully restart the server, then check the version actually running rather than trusting a closed ticket.
- **Look for signs of compromise.** Keep the logs before erasing anything. A server that was exposed during the exploitation window needs to be examined, not just updated.
- **Replace the secrets.** Machine keys, service accounts, access tokens: anything an attacker could have read on a compromised server must be replaced.

The second and fourth steps have a cost: a planned outage, sometimes the loss of active sessions, coordination with the teams who run the application. That is exactly why they have to be decided and scheduled, not left to individual initiative.

## What a decision-maker can ask

A manager who does not go into the technical detail can find out where the organisation stands with three questions.

- How many Internet-facing servers run IIS or ASP.NET, and how many have received both fixes and been restarted?
- Have the ones that were exposed before the fixes been examined?
- Have the machine keys and secrets on those servers been replaced, or can we explain why that is not needed?

A clear answer to the third question is the best sign that an incident has been handled all the way through.

## Sources

- [CERT-FR, alert CERTFR-2026-ALE-020 on Microsoft .NET and Windows IIS (in French)](https://cert.cyber.gouv.fr/alerte/CERTFR-2026-ALE-020)
- [Microsoft, Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance (11 December 2026, updated on the 15th)](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/)
- [Microsoft Security Response Center, Customer guidance for the out-of-band IIS security update CVE-2026-105519](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519)
- [Microsoft, Beyond patching: Protecting your business against AI-enabled attacks like ARTEX (11 December 2026)](https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/)
