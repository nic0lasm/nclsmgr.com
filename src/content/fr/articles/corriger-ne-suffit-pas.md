---
titre: Corriger ne suffit pas
description: La faille NemesIIS a été exploitée dans les jours qui ont suivi son correctif, puis par un ver. Ce qu'elle rappelle sur la remise en état d'un serveur.
date: 2026-12-19
statut: valide
---

Le 8 décembre, Microsoft a publié un correctif pour une faille critique de .NET Framework, suivie sous la référence CVE-2026-142748 et surnommée NemesIIS. Elle permet à un attaquant non authentifié d'exécuter du code à distance sur un serveur Windows qui fait tourner une application ASP.NET. Le 11 décembre, Microsoft indiquait que la faille était activement exploitée. Le 15, l'éditeur signalait un ver qui s'en sert pour passer d'un serveur IIS exposé à l'autre. Le 17, le CERT-FR mettait à jour son alerte pour le confirmer.

Rien de tout cela n'est inhabituel. Une faille grave sur un composant très répandu, un correctif, puis une exploitation rapide : le scénario est connu. Ce qui retient mon attention, c'est un point que Microsoft et le CERT-FR soulignent tous les deux, et qui change la façon de piloter la réponse.

## Le correctif ferme la porte, il ne rend pas les clés

Une application ASP.NET classique s'appuie sur des clés machine, qui servent notamment à signer et chiffrer certaines données échangées avec le navigateur. Un attaquant qui a pris pied sur le serveur peut les lire. Une fois ces clés en sa possession, il n'a plus besoin de la faille : il peut revenir par la grande porte, même sur un serveur corrigé et nettoyé.

Le CERT-FR le dit sans détour dans son alerte : lors d'incidents précédents, des attaquants ont repris pied sur des machines corrigées parce qu'ils détenaient des clés valides. Il recommande de les renouveler en cas de doute, de redémarrer le serveur pour que la rotation soit prise en compte, et fournit un script pour le faire. Microsoft donne la même consigne : si une exploitation est suspectée, les clés doivent être considérées comme exposées et remplacées.

Microsoft précise aussi avoir observé des attaquants exploiter NemesIIS à l'aide d'outils d'attaque automatisés reposant sur des agents d'IA, et chercher ensuite, sur les serveurs compromis, les réglages qui contiennent ces clés. L'outil va vite, et il sait ce qu'il cherche.

## Ce que je demande dans un plan de remise en état

Quand je pilote la réponse à une faille de ce type, la question « est-ce corrigé ? » ne suffit pas à clore le sujet. Le plan que je fais valider comporte quatre étapes distinctes, chacune avec un responsable et une preuve.

- **Inventorier.** Quels serveurs sont concernés, lesquels sont exposés à Internet, lesquels portent une fonction critique. Sans cet inventaire, on corrige ce que l'on connaît et l'on oublie le reste.
- **Corriger, puis vérifier.** Appliquer le correctif, redémarrer quand l'éditeur l'exige, et contrôler la version réellement installée plutôt que de se fier au ticket fermé.
- **Chercher la trace d'une compromission.** Avant d'effacer quoi que ce soit, conserver les journaux. Un serveur exposé pendant la fenêtre d'exploitation doit être examiné, pas seulement mis à jour.
- **Renouveler les secrets.** Clés machine, comptes de service, jetons d'accès : tout ce qu'un attaquant a pu lire sur un serveur compromis est à remplacer. C'est l'étape la plus souvent oubliée, parce qu'elle touche à l'exploitation et demande un redémarrage.

La quatrième étape a un coût : une coupure planifiée, parfois la déconnexion des sessions en cours, une coordination avec les équipes qui exploitent l'application. C'est précisément pour cela qu'elle doit être décidée et planifiée, et non laissée à l'initiative de chacun.

## Ce qu'un décideur peut demander

Pour un responsable qui n'entre pas dans le détail technique, trois questions suffisent à savoir où en est son organisation.

- Combien de serveurs exposés à Internet font tourner ASP.NET, et combien sont corrigés et vérifiés aujourd'hui ?
- Ceux qui étaient exposés avant le correctif ont-ils été examinés ?
- Les clés machine et les secrets de ces serveurs ont-ils été renouvelés, ou sait-on dire pourquoi ce n'est pas nécessaire ?

Une réponse claire à la troisième question est le meilleur signe qu'un incident a été traité jusqu'au bout.

## Sources

- [CERT-FR, alerte CERTFR-2026-ALE-020 sur Microsoft .NET et Windows IIS](https://cert.cyber.gouv.fr/alerte/CERTFR-2026-ALE-020)
- [Microsoft, Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance (11 décembre 2026, mis à jour le 15)](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/)
- [Microsoft, Beyond patching: Protecting your business against AI-enabled attacks like ARTEX (11 décembre 2026)](https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/)
