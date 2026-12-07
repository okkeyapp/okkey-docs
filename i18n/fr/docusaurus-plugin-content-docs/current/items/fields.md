---
title: Champs et sections
sidebar_position: 3
plans: [free, enterprise]
---

# Champs et sections

Un élément est un nom, des tags, des sections et des champs. Les champs secrets restent masqués jusqu'à ce que vous les révéliez, afin qu'ils ne restent pas à découvert sur la fiche.

Sur la fiche : "Nom de l'élément" (espace réservé "Nom"), "Tags", "Téléverser une icône" (JPG ou PNG, sinon "Choisissez une image JPG ou PNG."). Emplacement d'enregistrement : libellé "Enregistrer dans", espace réservé du coffre "Sélectionner un coffre", dossier "Aucun dossier". Boutons "Enregistrer" et "Annuler". Champs et sections personnalisés : "Ajouter un champ", "Ajouter une section avec un champ".

Les sections préréglées viennent en premier. Les sections personnalisées peuvent être réordonnées avec leurs champs. Un titre de section personnalisée utilise l'espace réservé "Ajouter un titre". Supprimer une section est "Supprimer la section", lorsque la section le permet. Supprimer un champ est "Supprimer le champ". Les champs préréglés requis (identifiant, mot de passe, la première URL, nom API, secrets API, numéro de carte, expiration, CVC, prénom et nom personnels) ne se suppriment pas ainsi.

Le champ "Fichier" et la catégorie "Fichiers sécurisés" apparaissent lorsque "Autoriser les fichiers dans les éléments" est activé. Ce paramètre est disponible sur Free et sur Enterprise.

## Types que vous pouvez ajouter

Libellés des types que vous pouvez ajouter :

| Type |
| --- |
| "Texte" |
| "E-mail" |
| "Téléphone" |
| "Adresse" |
| "Date" |
| "URL du site" |
| "Sélection" |
| "Texte multiligne" |
| "Secret" |
| "TOTP" |
| "Codes de récupération" |
| "Fichier" |
| "Élément" |

"Mot de passe" et CVC sont déjà sur les préréglages "Identifiant / Mot de passe" et "Carte de crédit".

"Carte de fidélité", "Véhicule" et "Réservation de voyage" sont construits à partir de "Texte", "Date", "Sélection" et "Texte multiligne". "Carte de fidélité", "Véhicule" et "Réservation de voyage" n'ont pas de champ "URL du site". Les modes "Remplir sur tout le site", "Remplir uniquement sur cette URL" et "Pas de remplissage automatique" ne s'y appliquent pas : l'extension propose ces éléments sur toute page où elle reconnaît un formulaire de cette catégorie.

Une adresse se découpe en "Rue", "Maison / bâtiment", "Appartement", "Ville / commune", "État / province", "Code postal", "Pays". Recherche de pays : "Rechercher des pays", vide - "Aucun pays trouvé".

Fichier : "Téléverser un fichier", "Supprimer le fichier". La limite de taille et les extensions viennent des paramètres de l'espace de travail. L'indication montre le maximum.

"Élément" : un lien vers un autre élément de l'espace de travail. Saisissez un titre dans "Rechercher des éléments" et choisissez un élément dans la liste. L'engrenage du champ ouvre un filtre par catégorie. En mode lecture, l'élément sélectionné a "Ouvrir l’élément". Si l'élément lié n'est pas disponible, le champ affiche "Lien perdu".

Une date ouvre un calendrier.

Le texte multiligne peut être mis en forme. Sélectionnez le texte et une barre apparaît au-dessus : style de paragraphe (normal et trois niveaux de titre), gras, italique, barré, souligné, listes à puces et numérotées, lien, surlignage, code en ligne, bloc de code, citation. Le texte est enregistré en Markdown. En mode lecture, la mise en forme s'affiche prête, et un bloc de code a un bouton de copie. L'extension montre le texte mis en forme, et la modification de l'élément s'ouvre dans l'application web.

Le TOTP montre le code et le temps restant. Dans le menu du champ : "Saisir un nouveau secret TOTP".

Codes de récupération : "Afficher les codes" / "Masquer les codes". En mode lecture, les codes utilisés peuvent être cochés.

Un secret est masqué par défaut. "Afficher la valeur" le révèle lorsque le champ n'a pas de menu propre.

## Engrenage du champ

L'engrenage ouvre des réglages supplémentaires pour le champ. Le menu dépend du type.

| Champ | Éléments |
| --- | --- |
| Mot de passe de connexion fixe | "Afficher le mot de passe" / "Masquer le mot de passe", "Générateur". |
| Secret configurable | Type : "Mot de passe", "Secret sur une ligne", "Secret multiligne". Puis révélation et "Générateur". Pour un mot de passe, les libellés de révélation sont "Afficher le mot de passe" ; pour un secret, "Afficher le secret". |
| TOTP | "Saisir un nouveau secret TOTP". |
| URL dans la section sites de connexion | "Remplir sur tout le site", "Remplir uniquement sur cette URL", "Pas de remplissage automatique". C'est ce qu'utilise l'[extension](../apps/extension.md). |
| Téléphone | "Activer le masque" / "Désactiver le masque". Le masque cache le numéro jusqu'à désactivation. |
| CVC/PIN | "Afficher le CVC/CVV" / "Masquer le CVC/CVV". |
| Sélection | "Entrer en mode édition" / "Quitter le mode édition". En mode édition, les options sont "Une valeur par ligne". Liste vide : "Aucun élément". |
| Texte multiligne | "Activer le clic pour copier" / "Désactiver le clic pour copier", "Activer l’éditeur enrichi" / "Désactiver l’éditeur enrichi". Le texte multiligne fonctionne comme un document ouvert avec mise en forme, donc le clic pour copier tout le champ est désactivé par défaut : vous pouvez sélectionner et copier des parties du texte. Vous pouvez activer le clic pour copier dans les réglages du champ, avec l'engrenage, lorsque vous en avez besoin. L'éditeur est activé par défaut. Avec l'éditeur désactivé, le champ reste une zone de texte simple et les marques Markdown restent visibles telles que saisies. |

Le générateur dans le champ : longueur 4-128, jeux "A-Z", "a-z", "0-9", "!@#$%^&*", "Robustesse :", "Temps de cassage :", "Régénérer", "Insérer", "Annuler".

Copier un champ sur la fiche est "Copier". Les secrets ne sont pas inclus dans la recherche de liste.

Quitter un nouvel élément sans enregistrer demande "Quitter sans enregistrer ?" - "Toutes les données saisies seront perdues." Bouton "Continuer".

:::tip
Les modes de remplissage automatique d'URL vivent dans le menu engrenage du champ. Ils décident si l'extension remplit le mot de passe sur tout le site ou seulement sur cette adresse.
:::

## Étapes suivantes

- [Catégories et modèles](./categories.md)
- [Actions sur les éléments](./actions.md)
- [Extension de navigateur](../apps/extension.md)
- [Paramètres des éléments](../workspace/index.md#items)
