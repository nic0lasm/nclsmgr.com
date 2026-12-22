---
titre: Shutting down to protect
description: After the intrusion at the French Treasury, services were taken offline as a precaution. A decision that has to be prepared well before the incident.
date: 2026-12-20
statut: valide
---

On 11 December, the French Ministry of the Economy announced that the information system of the Treasury directorate (direction générale du Trésor) was facing a cyberattack. According to the press release, a malicious actor exploited a recent critical flaw in a Microsoft application during the night of 9 to 10 December. Services were taken offline as a precaution for the duration of the investigation.

The release does not name the software involved and says nothing about any data leak. I will not speculate on those points. What interests me here is the decision it describes: shutting down services to protect the rest.

## A decision taken within hours

Shutting down a service means accepting a certain loss to avoid a possible one. Staff can no longer work, users or partners lose access to what they rely on, and nobody yet knows how long it will last. On the other side, nobody yet knows how far the attacker got.

That decision has to be taken quickly, often at night, by someone with the authority to take it. If the organisation finds out during the incident who can decide, on what criteria and with what consequences, it loses the hours that matter. Worse, it may not shut anything down at all, because nobody dares to carry the outage alone.

## What I get prepared in advance

In the projects I manage, I treat the ability to isolate a system as a requirement in its own right, just like a feature. It is prepared before go-live, and it is tested.

- **Who decides.** A named person and a deputy, reachable, with a written delegation. The technical team must know it can isolate without waiting for a meeting.
- **What gets cut, and in what order.** Internet access first, then links to other systems. Each cut must be possible without switching off what the investigation needs, starting with the logs.
- **What carries on without the system.** For each service, a degraded mode described in advance: manual processing, postponement, a fallback. This is work for the business teams, not only for IT.
- **How we come back.** The conditions to meet before reopening, and who confirms them. We reopen on evidence, not under pressure.

An exercise once a year, even a short one, shows what is missing. The first time, there is almost always a service nobody had classified, or a dependency nobody had written down.

## Say what you know, and only that

The Treasury's press release is short. It says what happened, when, what was done, and that an investigation is under way. It promises no return date and draws no conclusion about the attacker or the data.

That is the right way to communicate in the first days of an incident. Every published sentence will have to be stood by, and a claim contradicted later costs more than an acknowledged silence. I recommend preparing that first message in advance too, with the people who will approve it.

## What a decision-maker can check

- Do we know who, tonight, has the authority to isolate an Internet-facing service?
- For each critical service, is there a written degraded mode that the business teams know about?
- Has the shutdown been rehearsed at least once?

If any of these answers is no, that is the work to start first. It costs little compared to what it prevents.

## Source

- [French Ministry of the Economy, press release "Accès illégitime au système d'information de la direction générale du Trésor" (11 December 2026, in French)](https://presse.economie.gouv.fr/acces-illegitime-au-systeme-dinformation-de-la-direction-generale-du-tresor/)
