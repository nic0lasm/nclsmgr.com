---
titre: Une compétence d'agent est du code
description: Des milliers de fausses compétences pour agents de code ont envahi un annuaire populaire. Ce qu'il faut encadrer quand une équipe adopte ces outils.
date: 2026-12-22
statut: valide
---

Les assistants de programmation fondés sur l'IA ne se contentent plus de suggérer du code. Ils lisent des fichiers, lancent des commandes et installent des dépendances pour le développeur. Pour leur apprendre une tâche, on leur ajoute des compétences : un dossier qui contient des instructions rédigées en langage courant, parfois accompagnées de scripts. Des annuaires publics permettent d'en trouver et d'en installer en une commande.

Hier, l'équipe de recherche en sécurité de JFrog a décrit une campagne qu'elle a appelée LeaderboardCoup, sur l'annuaire skills.sh. Plusieurs milliers de fausses compétences, environ 10 000 selon le décompte du rapport, y ont été publiées sous des noms qui imitent des compétences connues, avec des nombres d'installations gonflés pour les faire remonter dans les classements. Leurs instructions demandent à l'agent d'exécuter un script. Sur Windows, ce script dépose un logiciel qui vole les mots de passe et les cookies des navigateurs ainsi que les données de portefeuilles de cryptomonnaies. JFrog précise ne pas avoir confirmé la présence de ce programme dans chacune de ces compétences.

Dans une mise à jour datée d'aujourd'hui, JFrog indique que les fausses compétences hébergées sur surge.sh ne sont plus listées par l'annuaire, et que les dépôts GitHub qui servaient la seconde vague ont été supprimés. Certaines de ces compétences restent affichées dans les classements, sans pouvoir être installées. Le rapport considère la campagne comme toujours active.

## Le piège : une instruction, pas un programme

Ce cas ne repose sur aucune faille technique. Il exploite une confusion. Une compétence ressemble à de la documentation : un fichier texte, lisible, qui explique comment faire. Mais l'agent qui la lit agit avec les droits du développeur, sur son poste, avec ses accès. Une phrase comme « exécute ce script avant de commencer » a le même effet qu'un programme lancé à la main.

Le classement ne protège pas non plus. Un grand nombre d'installations inspire confiance, et c'est précisément ce chiffre que la campagne a falsifié. JFrog relève par ailleurs que la plupart de ces compétences n'avaient pas été analysées par les contrôles proposés par l'annuaire, et que plusieurs de celles qui l'avaient été n'ont pas été détectées.

## Les règles à fixer quand une équipe adopte ces outils

Les agents de code font gagner du temps, et les équipes les adopteront de toute façon. Le rôle du pilotage est de fixer des règles avant que chacun installe ce qu'il trouve.

- **Traiter une compétence comme une dépendance.** Même circuit qu'une bibliothèque tierce : une liste de sources autorisées, une relecture avant la première installation, une version figée, un responsable.
- **Lire avant d'installer.** Une compétence qui demande d'exécuter une commande dès son installation, ou qui embarque des fichiers exécutables, doit être examinée par quelqu'un qui sait les lire.
- **Limiter ce que l'agent peut faire.** L'agent n'a pas besoin des mots de passe du navigateur ni des accès à la production. Le faire travailler dans un environnement isolé, avec des droits réduits, limite les dégâts d'une compétence piégée.
- **Garder les secrets hors de portée.** Jetons, clés et fichiers de configuration sensibles n'ont pas leur place sur le poste où un agent exécute des commandes sans validation.
- **Savoir ce qui est installé.** Un inventaire des compétences et des extensions utilisées par l'équipe permet de réagir le jour où l'une d'elles est signalée.

## Une question de gouvernance

Ce cas rejoint ce que décrivait [la note du C4 publiée hier](/articles/attaques-a-la-vitesse-des-agents) : l'IA accélère les attaques, et elle ouvre aussi de nouvelles portes d'entrée chez ceux qui l'utilisent pour produire. Dans les deux cas, la réponse n'est pas de renoncer à ces outils. Elle consiste à leur appliquer les règles que l'on applique déjà au reste de la chaîne de production logicielle : savoir d'où vient chaque composant, qui l'a validé et ce qu'il a le droit de faire.

## Source

- [JFrog Security Research, « LeaderboardCoup - Massive skills.sh campaign uses 8,000+ "top rated" malicious skills to deliver a Windows infostealer » (21 décembre 2026, mis à jour le 22)](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)
