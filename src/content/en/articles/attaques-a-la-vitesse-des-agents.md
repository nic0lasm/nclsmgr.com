---
titre: Attacks at the speed of agents
description: France's cyber crisis coordination centre warns about attack tools driven by AI agents. What that speed changes for how defence is organised.
date: 2026-12-21
statut: valide
---

Today CERT-FR published a note from the C4, the French cyber crisis coordination centre that brings together ANSSI (the national cybersecurity agency), the cyber defence command, the defence procurement agency DGA, and the intelligence services DGSE and DGSI. It covers what these services call offensive agentic environments: platforms that combine AI models able to reason, attack tools and a shared memory, and that carry out an intrusion from start to finish with little human input.

The finding is clear. In 2026, in France and elsewhere, these platforms were used for large-scale compromises. Some are named, such as Artex, Cairn, PentAGI or Cyberstrike. They let inexperienced attackers break into networks and move through them at a pace that used to require a trained team.

## Less than a day between the patch and the attack

The note gives an example I covered in [an earlier article](/articles/corriger-ne-suffit-pas): the NemesIIS flaw in .NET Framework. Microsoft released the fix on the evening of 8 December. The first exploitation attempts were seen the next morning.

That delay challenges a well-established habit: handling patches in monthly batches, after a test phase. For an Internet-facing system, that routine leaves several weeks to an attacker who only needs a few hours.

## What the C4 recommends

The measures it calls for are mostly basic ones. What makes the difference is putting them in place quickly.

- **Be able to cut a system off from the Internet quickly**, and prepare business continuity in case of a shutdown. That was the subject of [yesterday's article](/articles/couper-pour-proteger).
- **Respond faster to critical vulnerabilities**, especially on exposed systems.
- **Reduce Internet exposure**: anything that does not need to be reachable should not be.
- **Rate-limit access** and require multi-factor authentication.
- **Monitor network and application logs**, with automated response where possible.

The note also lists possible signs of this kind of attack, such as password spraying or bursts of activity separated by pauses, while stating that they are not enough on their own to identify one.

## What this changes for a project manager

I draw three consequences for how a project is run.

**The patching deadline becomes a contractual requirement.** For an exposed system, I recommend that the specification and the operations contract state a deadline for applying critical patches, expressed in hours, together with the emergency procedure that goes with it. A deadline that is not written down is not met.

**Exposure is decided at design time.** Every service open to the Internet needs a reason to exist and an owner. An admin interface reachable from outside, a forgotten test environment, an old endpoint never closed: these are the first targets for a tool that sweeps everything it finds.

**Detection must be able to act on its own.** If the attack unfolds within hours, an alert read the next morning comes too late. It has to be decided in advance which reactions can be automatic, such as blocking an address or suspending an account, and which ones need a human.

None of these measures is new. What is new is that the gap between an organisation that applies them and one that puts them off is now measured in hours.

## Source

- [CERT-FR, CERTFR-2026-CTI-011, "Menace associée aux environnements agentiques offensifs et recommandations" (21 December 2026, in French)](https://cert.cyber.gouv.fr/cti/CERTFR-2026-CTI-011/)
