---
title: Membres
sidebar_position: 2
plans: [free, enterprise]
---

# Membres

Invitations et accès des membres aux coffres. La section des paramètres s'intitule "Membres de l'espace de travail".

Sur Free en self-hosted, vous pouvez inviter 10 membres supplémentaires, sans compter le propriétaire. Ces 10 incluent aussi les invitations actives : statut "Non confirmé", et le lien n'a pas expiré. Une invitation révoquée ou expirée ne prend pas de place. Sur Enterprise, le nombre de membres supplémentaires est défini selon la licence.

Sur self-hosted, un propriétaire a un seul espace de travail, y compris sur Enterprise. Le propriétaire crée cet espace de travail lors de la première configuration du serveur. Une personne invitée rejoint immédiatement l'espace de travail du propriétaire ; elle n'obtient pas d'espace de travail personnel séparé. Un second espace de travail ne peut pas être créé. Retirer quelqu'un de l'espace de travail signifie qu'il perd l'accès au serveur. L'inscription sans invitation n'est pas disponible sur self-hosted.

Pour obtenir Enterprise, contactez l'équipe Okkey. Voir [Forfaits](../plans.md).

## Comment inviter {#how-to-invite}

Cliquez sur "Inviter". La fenêtre "Inviter des membres" s'ouvre. En haut se trouvent les onglets "E-mail" et "Lien d'invitation". Dans un même formulaire, chaque invitation est soit par e-mail, soit par lien. Le profil et les coffres ne se choisissent pas dans cette fenêtre. L'accès aux coffres se règle ensuite sur la "Fiche du membre" ou dans les paramètres du coffre.

### Par e-mail

Le sous-titre est : "Les nouveaux membres recevront un e-mail avec un lien pour rejoindre l'espace de travail".

1. Dans la ligne, saisissez un e-mail ("Saisir l'e-mail du membre…") et un rôle. Le rôle par défaut est "Utilisateur". "Propriétaire" n'est pas dans la liste. Une autre adresse s'ajoute avec "Ajouter plus". Une ligne en trop se retire avec "Supprimer la ligne".
2. Cliquez sur "Envoyer les invitations (N)". Pendant l'envoi, vous voyez "Envoi des invitations…". Lorsque la messagerie est active, le succès est "Invitations envoyées".

Tant que la messagerie est inactive, l'invitation est enregistrée avec le statut "Envoi en attente". Au-dessus du formulaire sur l'onglet "E-mail", un avis indique : "La messagerie n'est pas configurée. Les invitations seront envoyées lorsque la messagerie fonctionnera. Vous pouvez toujours créer des liens d'invitation." L'avis renvoie vers "Configurer la messagerie". Le toast à l'enregistrement est "Invitations enregistrées ; les e-mails seront envoyés une fois la messagerie configurée". Après un message de test réussi, les invitations en attente non expirées sont envoyées d'elles-mêmes. La liste des invitations a "Renvoyer" et "Copier le lien d'invitation", pour que vous puissiez transmettre le lien vous-même. Chaque pression sur "Copier le lien d'invitation" crée un nouveau lien ; le précédent, y compris celui de l'e-mail, cesse de fonctionner. La date d'expiration de l'invitation n'est pas prolongée. "Renvoyer" émet aussi un nouveau lien. Le lien donne accès à l'acceptation de l'invitation. Transmettez-le uniquement au destinataire, en personne. Comment activer la messagerie est décrit dans [E-mail](../install/email.md).

### Par lien

Le sous-titre est : "Créez des liens d'invitation à partager sans envoyer d'e-mail. Chaque lien expire et ne peut être utilisé qu'une seule fois."

1. Sur l'onglet "Lien d'invitation", chaque ligne n'a qu'un rôle. Le défaut est "Utilisateur". "Propriétaire" n'est pas dans la liste. Une autre ligne s'ajoute avec "Ajouter plus". Une ligne en trop se retire avec "Supprimer la ligne".
2. Cliquez sur "Créer des liens d'invitation (N)". Pendant la création, vous voyez "Création des liens d'invitation…".
3. Un seul lien est copié immédiatement dans le presse-papiers. Plusieurs liens apparaissent en liste numérotée : rôle et lien, chacun avec "Copier le lien d'invitation". Le sous-titre des résultats est : "Copiez chaque lien d'invitation et partagez-le de façon sécurisée. Les liens expirent et sont à usage unique." Le bouton est "Terminé".

Dans la liste des membres, une invitation par lien est libellée "Lien d'invitation". "Copier le lien d'invitation" et "Supprimer l'invitation" restent ; "Renvoyer" n'est pas affiché.

:::warning
Le lien permet à quiconque le possède de rejoindre avec le rôle choisi. Partagez-le uniquement avec la personne que vous invitez.
:::

Tout utilisateur connecté avec le lien peut l'accepter - l'e-mail n'est pas confronté. Sur self-hosted, la personne n'a pas d'autre espace de travail sur ce serveur : le lien est la façon de s'inscrire et de rejoindre l'unique espace de travail. L'inscription sans invitation n'est pas disponible sur self-hosted. Un lien révoqué, expiré ou déjà utilisé cesse de fonctionner. Chaque pression sur "Copier le lien d'invitation" crée un nouveau lien ; le précédent cesse de fonctionner. La date d'expiration de l'invitation n'est pas prolongée.

Inviter par lien ne nécessite pas de messagerie. Le lien est construit à partir de l'URL publique de l'application définie dans "Messagerie" (ou `PUBLIC_APP_URL`). Sans elle, l'invitation ne peut pas être créée.

Si la personne n'a pas encore de compte sur ce serveur, l'inscription nécessite toujours le code de l'e-mail. Tant que la messagerie du serveur n'est pas active, l'administrateur du serveur peut trouver le code dans les journaux du worker.

Le lien dure 14 jours et est à usage unique. Vous pouvez en créer au plus 50 à la fois. Une invitation par lien prend une place comme une invitation par e-mail : une invitation active avec le statut "Non confirmé" compte dans le plafond Free.

Sur la page "Invitation à l'espace de travail", il y a trois états :

- si vous n'êtes pas connecté - uniquement le bouton "Continuer" ;
- si vous êtes connecté et que le coffre est verrouillé - le texte "Déverrouillez votre coffre pour rejoindre cet espace de travail." et le bouton "Déverrouiller le coffre" ;
- si le coffre est déjà déverrouillé - l'invitation est acceptée d'elle-même.

## Fiche du membre {#member-card}

Ouvrez la ligne du membre. Le titre de la fenêtre est "Fiche du membre".

Ici vous voyez "Rôle" et le bloc "Coffres et profils". Recherche de coffre : "Rechercher…". S'il n'y a pas de coffres partagés, le texte est "Aucun coffre partagé".

Le rôle et l'accès aux coffres du propriétaire sont verrouillés. Un membre peut être retiré ("Supprimer le membre ?"), et une invitation peut être révoquée ("Supprimer l'invitation ?", bouton "Supprimer l'invitation"). Le propriétaire ne peut pas être retiré. Une invitation non acceptée est marquée "Non confirmé".

Pour enregistrer l'accès aux coffres, le coffre doit être ouvert. Sinon la fenêtre affiche "Déverrouillez votre coffre pour enregistrer les modifications".

## Comment vérifier

1. Sur Free, la section a un bouton "Inviter", pas une note indiquant que les membres manquent au forfait.
2. Envoyez une invitation à une nouvelle adresse avec le rôle "Utilisateur". Lorsque la messagerie est active, la liste "Membres supplémentaires" montre une ligne avec le badge "Non confirmé". Lorsque la messagerie est inactive, le statut est "Envoi en attente".
3. Créez un lien sur l'onglet "Lien d'invitation", ouvrez-le dans un autre navigateur et rejoignez. La nouvelle personne rejoint l'espace de travail du propriétaire ; il n'y a pas d'espace de travail personnel séparé.
4. La onzième invitation active, ou le onzième membre au-delà du propriétaire, ne s'enregistre pas.
5. Sur la fiche du propriétaire, le rôle ne change pas, et il n'y a pas de bouton pour retirer le propriétaire.
6. Retirez un membre. Il ne peut plus se connecter au serveur.

## Étapes suivantes

- [Rôles](./roles.md)
- [Profils](./profiles.md)
- [Coffres](./vaults.md)
