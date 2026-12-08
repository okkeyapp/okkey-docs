---
title: Listes d'éléments
sidebar_position: 5
plans: [free, enterprise]
---

# Listes d'éléments

La liste "Tous les éléments" est construite côté client à partir des éléments déchiffrés. C'est pourquoi la recherche n'envoie rien au serveur et ne regarde pas les secrets. Vide : "Aucun élément". Pendant le chargement des données : "Chargement des éléments". Une longue liste charge davantage au défilement.

Recherche, filtre et tri sont trois mécanismes distincts. Le filtre ne remplace pas la recherche.

## Recherche

Champ "Rechercher…", commande d'effacement "Effacer la recherche".

Tant que le champ a du texte, le coffre, la vue de coffre, le dossier et la catégorie restent hors de l'échantillon : chaque élément chargé est recherché, puis le filtre (favoris, archive, etc.) s'applique par-dessus. Le tri pendant la recherche est d'abord la force de correspondance, puis le tri sélectionné.

Une correspondance dans le titre compte plus qu'une correspondance dans une adresse. La première adresse compte plus que la suivante.

Une requête qui commence par `#` et a du texte après le dièse cherche le tag entier, sans tenir compte de la casse. Les autres champs sont exclus de cette requête. Un autre tag masque l'élément.

Secrets, mots de passe et notes restent hors de cette correspondance. La description de ligne est à l'écran, et la recherche ne l'utilise pas. La recherche dans la fenêtre de capsule est séparée : elle regarde les champs ouverts des sections préréglées.

Un tag peut aussi être choisi depuis le filtre, élément "Tags" : recherche "Rechercher des tags", vide - "Aucun tag trouvé". Le choix place `#tag` dans le champ de recherche.

:::tip
Une recherche texte abandonne le coffre et le dossier. Pour rester dans un coffre, utilisez le filtre.
:::

## Filtres

Le bouton est libellé pour l'accessibilité "Filtrer la liste des éléments". Le menu n'a que quatre modes. Tout le reste est une portée (coffre, dossier, catégorie, tag) ou un filtre issu de la surveillance.

Effacer la portée est le bouton rouge sur la puce. Il retire le coffre, le dossier, la recherche et le filtre. Le tri et l'élément ouvert restent. "Tous les éléments" dans la barre latérale signifie la même chose.

| Élément | Ce qui reste |
| --- | --- |
| "Tous les éléments" | Non supprimés et non archivés. |
| "Favoris" | Pareil, plus les éléments marqués favoris. Archive et corbeille n'y arrivent pas. |
| "Archivés" | Archive, pas suppression. |
| "Récemment supprimés" | Éléments marqués supprimés. Ils restent ici jusqu'à la fin de la [rétention](../workspace/index.md#items). |

Portées dans le même menu :

| Portée | Pourquoi |
| --- | --- |
| "Coffres" | Un coffre. La liste se restreint à ses éléments lorsqu'il n'y a pas de recherche texte. |
| "Dossiers" | Le dossier sélectionné et les dossiers imbriqués. Le filtre de l'extension fonctionne de la même façon. |
| "Catégories" | Uniquement les éléments de cette catégorie. Vide : "Aucune catégorie avec des éléments". Une catégorie n'est pas combinée avec une recherche déjà saisie : la recherche l'emporte. |
| "Tags" | Transforme le choix en recherche `#tag`. |

"Personnel" et "Partagé" sur la page de surveillance choisissent un ensemble de coffres. Dans la liste, ils apparaissent comme une puce.

Les filtres de surveillance ne sont pas listés dans le menu de filtre. "Afficher" sur [Surveillance](../monitoring.md) les définit. "Surveillance" est sur Enterprise. Si le paramètre est encore dans l'adresse, la liste conserve les éléments non archivés, non supprimés du rapport :

| Filtre d'adresse | Libellé que le déclencheur affiche |
| --- | --- |
| reused | "Mots de passe réutilisés" |
| strong | "Mots de passe forts" |
| medium | "Mots de passe moyens" |
| weak | "Mots de passe faibles" |
| stale | "Mots de passe obsolètes" |
| compromised | "Mots de passe compromis" |
| 2fa-gap | "2FA disponible mais non configurée" |
| passkey-gap | "Passkeys disponibles mais non configurées" |

"Afficher" libelle le filtre avec le titre de la carte de surveillance.

Pendant qu'un rapport de surveillance charge, la liste l'attend si un tel filtre est actif. La carte passkey est toujours vide pour l'instant, donc "Afficher" dessus renvoie une liste vide.

## Tri

Bouton "Trier la liste des éléments". Le défaut est "Plus récents d'abord".

Groupe "Par date :" :

| Élément | Ordre |
| --- | --- |
| "Plus récents d'abord" | Selon l'heure de mise à jour de l'élément. Les sections de liste sont mois et année. |
| "Plus anciens d'abord" | Le même champ, plus anciens d'abord. |

Groupe "Par alphabet :" :

| Élément | Ordre |
| --- | --- |
| "Alphabet" | Par titre. L'ordre des lettres suit l'alphabet russe aussi dans l'interface anglaise. |
| "Alphabet inversé" | L'ordre inverse. |

Les sections alphabétiques sont la première lettre du titre en majuscule de la langue de l'interface. Si le premier caractère n'est pas une lettre, la section est `#`. `#` vient toujours avant les lettres dans l'ordre des sections. Dans une section, l'ordre des lignes est le tri sélectionné.

## Étapes suivantes

- [Surveillance](../monitoring.md)
- [Dossiers](./folders.md)
- [Actions sur les éléments](./actions.md)
