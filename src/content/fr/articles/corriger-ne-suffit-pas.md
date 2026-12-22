---
titre: Corriger ne suffit pas
description: Deux failles critiques de .NET et d'IIS ont été exploitées dès leur correction, l'une par un ver. Ce qu'elles rappellent sur la remise en état d'un serveur.
date: 2026-12-19
statut: valide
---

Début décembre, Microsoft a corrigé deux failles critiques qui touchent les serveurs web Windows. La première, CVE-2026-142748, surnommée NemesIIS, se trouve dans .NET Framework : elle permet à un attaquant non authentifié d'exécuter du code à distance sur un serveur qui fait tourner une application ASP.NET. Son correctif est sorti le 8 décembre. La seconde, CVE-2026-105519, concerne IIS lui-même et a reçu un correctif hors du calendrier habituel le 10 décembre. Microsoft indique que les deux sont activement exploitées.

Le 15 décembre, Microsoft a signalé un ver qui exploite NemesIIS pour passer d'un serveur IIS exposé à l'autre. Le 17, le CERT-FR a mis à jour son alerte pour le confirmer.

Une faille grave, un correctif, puis une exploitation rapide : le scénario est connu. Deux points de ces alertes méritent pourtant qu'on s'y arrête, parce qu'ils changent la façon de piloter la réponse.

## Deux correctifs, et un vrai redémarrage

Les deux correctifs sont distincts : celui d'IIS ne contient pas celui de .NET Framework, et il faut installer les deux là où ils s'appliquent. Surtout, Microsoft précise que relancer IIS ou recycler les pools d'applications ne suffit pas. Le serveur n'est protégé qu'une fois Windows entièrement redémarré.

Ce détail a des conséquences concrètes. Un redémarrage complet d'un serveur de production se planifie, se négocie avec les équipes qui l'exploitent et coupe le service pendant quelques minutes. Tant qu'il n'a pas eu lieu, le correctif est installé mais le serveur reste vulnérable.

## Le correctif ferme la porte, il ne rend pas les clés

Une application ASP.NET classique s'appuie sur des clés machine, qui servent notamment à signer et chiffrer certaines données échangées avec le navigateur. Un attaquant qui a pris pied sur le serveur peut les lire. Une fois ces clés en sa possession, il n'a plus besoin de la faille : il peut revenir par la grande porte, même sur un serveur corrigé et nettoyé.

Le CERT-FR le dit sans détour dans son alerte : lors d'incidents précédents, des attaquants ont repris pied sur des machines corrigées parce qu'ils détenaient des clés valides. Il recommande de les renouveler en cas de doute, de redémarrer le serveur pour que la rotation soit prise en compte, et fournit un script pour le faire. Microsoft donne la même consigne : si une exploitation est suspectée, les clés doivent être considérées comme exposées et remplacées.

Microsoft précise aussi avoir observé des attaquants exploiter NemesIIS à l'aide d'outils d'attaque automatisés reposant sur des agents d'IA, et chercher ensuite, sur les serveurs compromis, les réglages qui contiennent ces clés. L'outil va vite, et il sait ce qu'il cherche.

## Ce qu'un plan de remise en état devrait comporter

Face à une faille de ce type, la question « est-ce corrigé ? » ne suffit pas à clore le sujet. Je recommande un plan en quatre étapes distinctes, chacune avec un responsable et une preuve.

- **Inventorier.** Quels serveurs sont concernés, lesquels sont exposés à Internet, lesquels portent une fonction critique. Sans cet inventaire, on corrige ce que l'on connaît et l'on oublie le reste.
- **Corriger, redémarrer, vérifier.** Installer chaque correctif applicable, redémarrer complètement le serveur, puis contrôler la version réellement en service plutôt que de se fier au ticket fermé.
- **Chercher la trace d'une compromission.** Avant d'effacer quoi que ce soit, conserver les journaux. Un serveur exposé pendant la fenêtre d'exploitation doit être examiné, pas seulement mis à jour.
- **Renouveler les secrets.** Clés machine, comptes de service, jetons d'accès : tout ce qu'un attaquant a pu lire sur un serveur compromis est à remplacer.

Les deuxième et quatrième étapes ont un coût : une coupure planifiée, parfois la déconnexion des sessions en cours, une coordination avec les équipes qui exploitent l'application. C'est précisément pour cela qu'elles doivent être décidées et planifiées, et non laissées à l'initiative de chacun.

## Ce qu'un décideur peut demander

Pour un responsable qui n'entre pas dans le détail technique, trois questions suffisent à savoir où en est son organisation.

- Combien de serveurs exposés à Internet font tourner IIS ou ASP.NET, et combien ont reçu les deux correctifs et ont été redémarrés ?
- Ceux qui étaient exposés avant les correctifs ont-ils été examinés ?
- Les clés machine et les secrets de ces serveurs ont-ils été renouvelés, ou sait-on dire pourquoi ce n'est pas nécessaire ?

Une réponse claire à la troisième question est le meilleur signe qu'un incident a été traité jusqu'au bout.

## Sources

- [CERT-FR, alerte CERTFR-2026-ALE-020 sur Microsoft .NET et Windows IIS](https://cert.cyber.gouv.fr/alerte/CERTFR-2026-ALE-020)
- [Microsoft, Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance (11 décembre 2026, mis à jour le 15)](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/)
- [Microsoft Security Response Center, Customer guidance for the out-of-band IIS security update CVE-2026-105519](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519)
- [Microsoft, Beyond patching: Protecting your business against AI-enabled attacks like ARTEX (11 décembre 2026)](https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/)
