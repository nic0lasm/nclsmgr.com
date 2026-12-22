---
titre: Des attaques à la vitesse des agents
description: Le C4 alerte sur les outils d'attaque automatisés par des agents d'IA. Ce que cette vitesse change pour l'organisation de la défense.
date: 2026-12-21
statut: valide
---

Le CERT-FR a publié aujourd'hui une note du C4, le centre de coordination des crises cyber qui réunit l'ANSSI, le commandement de la cyberdéfense, la DGA, la DGSE et la DGSI. Elle porte sur ce que ces services appellent des environnements agentiques offensifs : des plateformes qui combinent des modèles d'IA capables de raisonner, des outils d'attaque et une mémoire partagée, et qui conduisent une intrusion de bout en bout avec peu d'intervention humaine.

Le constat est net. En 2026, en France comme ailleurs, ces plateformes ont servi à des compromissions massives. Certaines sont citées par leur nom, comme Artex, Cairn, PentAGI ou Cyberstrike. Elles permettent à des attaquants peu expérimentés de mener des intrusions et des déplacements dans un réseau à un rythme qui demandait auparavant une équipe entraînée.

## Moins d'une journée entre le correctif et l'attaque

La note donne un exemple que j'ai évoqué dans [un article précédent](/articles/corriger-ne-suffit-pas) : la faille NemesIIS dans .NET Framework. Microsoft a publié le correctif le soir du 8 décembre. Les premières tentatives d'exploitation ont été observées dès le lendemain matin.

Ce délai remet en cause une habitude bien installée, qui consiste à traiter les correctifs par lots mensuels, après une phase de test. Pour un système exposé à Internet, cette organisation laisse plusieurs semaines à un attaquant qui n'a besoin que de quelques heures.

## Ce que le C4 recommande

Les mesures demandées sont, pour l'essentiel, des mesures élémentaires. C'est leur mise en œuvre rapide qui fait la différence.

- **Pouvoir couper un système d'Internet rapidement**, et préparer la continuité de l'activité en cas d'arrêt. C'est le sujet de [l'article d'hier](/articles/couper-pour-proteger).
- **Réagir plus vite aux vulnérabilités critiques**, en particulier sur les systèmes exposés.
- **Réduire l'exposition à Internet** : ce qui n'a pas besoin d'être joignable ne doit pas l'être.
- **Limiter le débit des accès** et imposer l'authentification à plusieurs facteurs.
- **Surveiller les journaux** du réseau et des applications, avec une réponse automatisée quand c'est possible.

La note signale aussi des indices possibles d'une attaque de ce type, comme des tentatives de mots de passe en série ou des rafales d'activité séparées par des pauses, tout en précisant qu'ils ne suffisent pas à la caractériser.

## Ce que cela change pour un chef de projet

J'en tire trois conséquences pour la conduite d'un projet.

**Le délai de correction devient une exigence contractuelle.** Pour un système exposé, je recommande d'écrire dans le cahier des charges et dans le contrat d'exploitation un délai d'application des correctifs critiques exprimé en heures, avec la procédure d'urgence qui va avec. Un délai qui n'est pas écrit n'est pas tenu.

**L'exposition se décide en conception.** Chaque service ouvert sur Internet doit avoir une raison d'être et un responsable. Une interface d'administration joignable depuis l'extérieur, un environnement de test oublié, un ancien point d'accès jamais fermé : ce sont les premières cibles d'un outil qui balaie tout ce qu'il trouve.

**La détection doit pouvoir agir seule.** Si l'attaque se déroule en quelques heures, une alerte lue le lendemain matin arrive trop tard. Il faut décider à l'avance quelles réactions peuvent être automatiques, comme bloquer une adresse ou suspendre un compte, et lesquelles demandent un humain.

Aucune de ces mesures n'est nouvelle. Ce qui est nouveau, c'est que l'écart entre une organisation qui les applique et une organisation qui les remet à plus tard se mesure désormais en heures.

## Source

- [CERT-FR, CERTFR-2026-CTI-011, « Menace associée aux environnements agentiques offensifs et recommandations » (21 décembre 2026)](https://cert.cyber.gouv.fr/cti/CERTFR-2026-CTI-011/)
