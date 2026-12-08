---
title: Surveillance
sidebar_position: 9
plans: [enterprise]
---

# Surveillance

"Surveillance" est dans la barre latérale sur Enterprise. Free n'a pas cet élément. La page regarde les éléments auxquels vous avez accès dans l'espace de travail actuel et montre les mots de passe faibles, réutilisés et autres risques. Le calcul s'exécute sur votre appareil. Le badge de la carte est "Bêta".

Le texte de la page indique que le score est calculé à partir des enregistrements auxquels vous avez accès, que l'analyse s'exécute localement et qu'elle ne collecte pas de statistiques sur vos données.

S'il n'y a pas de mots de passe, le titre est "Rien à analyser pour le moment" et le bouton est "Aller aux éléments". Si aucun problème n'est trouvé, le titre est "Tout semble en ordre".

"Afficher" ouvre la liste des éléments avec un filtre déjà sélectionné. Portée des coffres : "Tous les coffres", "Personnel", "Partagé".

## Cartes

| Carte | Ce qu'elle couvre |
| --- | --- |
| "Score global" | Le niveau global sur les enregistrements auxquels vous avez accès dans l'espace de travail. Libellés de niveau : "Excellent", "Bon", "Correct", "Faible". |
| "Robustesse des mots de passe" | Parts de "fort", "moyen" et "faible". Le compteur est libellé "Mots de passe". |
| "Mots de passe réutilisés" | Le même mot de passe sur plusieurs comptes. |
| "Mots de passe faibles" | Des mots de passe plus faciles à deviner. |
| "Mots de passe compromis" | Des mots de passe issus de fuites connues. La vérification utilise Have I Been Pwned : seul un préfixe de hachage SHA-1 est envoyé au serveur. L'appareil n'envoie pas le mot de passe complet. |
| "Mots de passe obsolètes" | Le mot de passe n'a pas changé depuis plus d'un an. |
| "2FA disponible mais non configurée" | Certains comptes peuvent utiliser un second facteur, et l'élément n'en a pas. |
| "Passkeys disponibles mais non configurées" | Le service de l'élément prend en charge une passkey, et l'élément n'en a pas. |

La liste de domaines pour 2FA et passkeys est libellée comme le "catalogue de capacités de domaine Okkey" ouvert.

"Afficher" définit un filtre de liste. Ces éléments ne sont pas dans le menu de filtres ordinaire : ils viennent de la page de surveillance. Voir [Listes d'éléments](./items/lists.md).

## Comment vérifier

1. Sur Free la barre latérale n'a pas "Surveillance".
2. Sur Enterprise ouvrez "Surveillance". Sans mots de passe vous voyez "Rien à analyser pour le moment" et "Aller aux éléments".
3. Avec des mots de passe les cartes du tableau sont visibles, avec le badge "Bêta". "Afficher" ouvre la liste avec le filtre de cette carte. "Tous les coffres", "Personnel" et "Partagé" changent l'ensemble des coffres.

## Étapes suivantes

- [Listes d'éléments](./items/lists.md)
- [Forfaits](./plans.md)
- [Protection](./security/keys.md)
