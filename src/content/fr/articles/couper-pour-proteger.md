---
titre: Couper pour protéger
description: Après l'intrusion à la direction générale du Trésor, des services ont été mis hors ligne par précaution. Une décision qui se prépare bien avant l'incident.
date: 2026-12-20
statut: valide
---

Le 11 décembre, le ministère de l'Économie a annoncé que le système d'information de la direction générale du Trésor faisait face à une cyberattaque. Selon le communiqué, un acteur malveillant a exploité dans la nuit du 9 au 10 décembre une faille critique récente liée à un applicatif Microsoft. Des services ont été mis hors ligne de manière préventive, pour la durée des investigations.

Le communiqué ne nomme pas le logiciel concerné et ne dit rien d'une éventuelle fuite de données. Je ne ferai pas de supposition sur ces points. Ce qui m'intéresse ici est la décision qu'il décrit : couper des services pour protéger le reste.

## Une décision qui se prend en quelques heures

Couper un service, c'est accepter une perte certaine pour éviter une perte possible. Des agents ne peuvent plus travailler, des usagers ou des partenaires n'ont plus accès à ce qu'ils attendent, et personne ne sait encore combien de temps cela durera. En face, on ne sait pas encore jusqu'où l'attaquant est allé.

Cette décision doit être prise vite, souvent la nuit, par quelqu'un qui en a l'autorité. Si l'on découvre au moment de l'incident qui peut décider, sur quels critères et avec quelles conséquences, on perd les heures qui comptent. Pire, on risque de ne pas couper du tout, parce que personne n'ose porter seul l'arrêt d'un service.

## Ce que je fais préparer à froid

Dans les projets que je pilote, je considère la capacité à isoler un système comme une exigence à part entière, au même titre qu'une fonctionnalité. Elle se prépare avant la mise en service, et se vérifie.

- **Qui décide.** Un nom et un suppléant, joignables, avec une délégation écrite. L'équipe technique doit savoir qu'elle peut isoler sans attendre une réunion.
- **Ce que l'on coupe, et dans quel ordre.** Les accès depuis Internet d'abord, puis les liaisons avec les autres systèmes. Chaque coupure doit être possible sans éteindre ce qui permet d'enquêter, à commencer par les journaux.
- **Ce qui continue sans le système.** Pour chaque service, un mode dégradé décrit à l'avance : un traitement manuel, un report, une solution de secours. C'est le travail des métiers, pas seulement de l'informatique.
- **Comment on revient.** Les conditions à remplir avant de rouvrir, et qui les constate. On rouvre sur une preuve, pas sous la pression.

Un exercice une fois par an, même court, montre ce qui manque. La première fois, on découvre presque toujours un service que personne n'avait classé, ou une dépendance que personne n'avait notée.

## Dire ce que l'on sait, et seulement cela

Le communiqué du Trésor est court. Il dit ce qui s'est passé, quand, ce qui a été fait, et qu'une enquête est en cours. Il ne promet pas de délai de retour et n'avance aucune conclusion sur l'auteur ni sur les données.

C'est la bonne façon de communiquer dans les premiers jours d'un incident. Chaque phrase publiée devra être tenue, et une affirmation démentie plus tard coûte plus cher qu'un silence assumé. Je recommande de préparer ce premier message à froid lui aussi, avec les personnes qui le valideront.

## Ce qu'un décideur peut vérifier

- Sait-on qui, cette nuit, a l'autorité pour isoler un service exposé à Internet ?
- Pour chaque service critique, existe-t-il un mode dégradé écrit et connu des équipes métier ?
- La coupure a-t-elle été exercée au moins une fois ?

Si l'une de ces réponses est non, c'est le chantier à ouvrir en premier. Il coûte peu au regard de ce qu'il évite.

## Source

- [Ministère de l'Économie, communiqué « Accès illégitime au système d'information de la direction générale du Trésor » (11 décembre 2026)](https://presse.economie.gouv.fr/acces-illegitime-au-systeme-dinformation-de-la-direction-generale-du-tresor/)
