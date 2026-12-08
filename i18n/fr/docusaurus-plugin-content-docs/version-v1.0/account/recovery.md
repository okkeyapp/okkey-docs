---
title: Récupération
sidebar_position: 4
plans: [free, enterprise]
---

# Récupération {#recovery}

L'élément de menu est "Récupération", et le titre est "Récupération d'accès". L'adresse est `?popup=settings|recovery`. Configurez une méthode à l'avance. Si le mot de passe principal est oublié, le serveur ne peut pas le deviner.

La clé de récupération est sur Free et sur Enterprise. "Appareils de confiance" et "Contacts de confiance" sont sur Enterprise. Sur Free les commutateurs ne s'activent pas, et le texte en dessous est "Cette méthode de récupération nécessite un forfait payant." La note dit "Des méthodes de récupération supplémentaires (appareils de confiance et contacts de confiance) sont disponibles avec les forfaits payants." Le lien "Changer de forfait" ouvre [Changer de forfait](../workspace/plan.md).

## Clé de récupération

La légende est "Cette clé aide à rétablir l'accès à votre compte si vous oubliez votre mot de passe principal". Activez le commutateur "Clé de récupération". Le coffre doit être déverrouillé, sinon : "Déverrouillez votre coffre pour gérer la clé de récupération."

La clé n'est montrée que lorsque vous venez de la créer ou de la régénérer. "Copier" et "Télécharger le PDF". Le titre du PDF est "Clé de récupération Okkey". Le texte dit de garder la clé hors ligne : quiconque a la clé peut rétablir l'accès. Après copie ou téléchargement, "Clé copiée ou téléchargée :" affiche une marque. Jusque-là il indique "non".

La clé ne peut pas être désactivée après sa création. "Régénérer" en émet une nouvelle et avertit "Après la régénération de la clé, l'ancienne clé ne fonctionnera plus." Le toast est "Clé de récupération régénérée". Pour copier une clé déjà enregistrée, régénérez-la : "Régénérez la clé pour la copier ou la télécharger à nouveau. La clé précédente cessera de fonctionner."

La même clé est proposée à l'inscription : "Enregistrez votre clé de récupération". Si la clé n'a pas été enregistrée, l'écran avec "Créer une clé de récupération" s'ouvre avant que vous puissiez utiliser le coffre. Voir [Déverrouillage](./unlock.md#recovery-key-required).

### Connexion avec la clé

Sur "Le coffre est verrouillé", "Mot de passe principal oublié ?" ouvre "Mot de passe principal oublié ?". La méthode "Clé de récupération" a un champ avec l'indication `XXXX-XXXX-XXXX-…`, "Nouveau mot de passe principal", "Répéter le nouveau mot de passe principal", et le bouton "Rétablir l'accès". Le nouveau mot de passe a au moins 12 caractères.

Après le changement de mot de passe, "Enregistrez votre nouvelle clé de récupération" indique que la clé précédente n'est plus valide. "Copier" ou "Télécharger le PDF", puis "Continuer". L'avertissement dit que la clé n'est montrée qu'une fois, et qu'après "Continuer" vous ne pourrez plus la télécharger.

Si la récupération s'exécute dans un navigateur qui n'avait pas déjà le coffre, ce navigateur devient l'appareil de confiance, et les appareils de confiance précédents sont révoqués. Ils doivent être confirmés à nouveau.

Une mauvaise clé : "Impossible de rétablir l'accès avec cette clé de récupération. Vérifiez la clé et réessayez." Trop de tentatives : "Trop de tentatives. Réessayez plus tard."

Une demande de récupération via un appareil de confiance ou des contacts de confiance est valable 1 heure.

## Appareils de confiance {#trusted-devices}

Enterprise uniquement. La légende est "Aide à rétablir votre compte via vos autres appareils de confiance si vous y êtes connecté". Pour l'activer il faut au moins deux appareils de confiance, dont l'actuel. Sinon : "Ajoutez un autre appareil de confiance avant d'activer cette méthode de récupération" et "Ajoutez d'abord au moins 2 appareils de confiance, y compris celui-ci."

Sur "Mot de passe principal oublié ?" la méthode est "Appareils de confiance", avec l'indication "Utilisez un autre appareil qui fait déjà confiance à ce compte".

1. Cliquez sur "Demander la récupération depuis un appareil de confiance". Le texte dit de démarrer une demande, puis de l'approuver sur un autre appareil de confiance où le coffre est déverrouillé.
2. Sur cet appareil la fenêtre est "Demande de récupération de compte". Confirmez seulement si vous reconnaissez l'appareil. Les boutons sont "Confirmer" et "Rejeter". "Plus d'actions" inclut "Bloquer l'appareil".
3. Après "Approuvé. Définissez un nouveau mot de passe principal pour terminer." définissez le mot de passe et cliquez sur "Rétablir l'accès".

Une demande rejetée : "Demande de récupération rejetée". Une expirée : "Demande de récupération expirée", avec "Recommencer". Si l'appareil a été bloqué définitivement : "Cet appareil est bloqué", et la connexion depuis ce navigateur n'est plus possible.

## Contacts de confiance {#trusted-contacts}

Enterprise uniquement. La légende est "Ajoutez au moins 3 contacts de confiance qui peuvent aider à rétablir l'accès". Un contact doit déjà être un utilisateur Okkey. Sinon : "Le contact doit être un utilisateur Okkey existant." Vous ne pouvez pas inviter votre propre compte : "Vous ne pouvez pas inviter votre propre compte."

"Ajouter", le champ "Saisir l'e-mail du contact", "Envoyer l'invitation (N)". Tant que moins de trois sont confirmés : "N contacts confirmés supplémentaires nécessaires" et "Ajoutez d'abord au moins 3 contacts confirmés." Quand il y en a assez, le statut est "Prêt". La suppression demande "Retirer le contact de confiance ?".

La personne invitée voit "Invitation de contact de confiance" et les boutons "Accepter" ou "Refuser". La liste "Je suis un contact de confiance" montre les comptes que vous pouvez aider. Vous pouvez quitter depuis là : "Quitter les contacts de confiance ?".

Sur "Mot de passe principal oublié ?" la méthode est "Contacts de confiance", avec l'indication "Demandez de l'aide à vos contacts de confiance confirmés".

1. Cliquez sur "Demander de l'aide aux contacts de confiance".
2. Un contact avec le coffre déverrouillé confirme l'aide dans "Aider un contact à rétablir l'accès". Le bouton est "Confirmer l'aide à la récupération". Le texte demande de confirmer seulement une personne que vous reconnaissez. Progression : "Aide confirmée : N / M".
3. Quand assez d'aide est là, définissez un nouveau mot de passe principal et cliquez sur "Rétablir l'accès".
4. La demande peut être révoquée avec "Révoquer la demande".

## Comment vérifier

1. Sur Free, dans Récupération, activez "Clé de récupération", téléchargez le PDF et rechargez. Le commutateur reste activé, "Copier" a disparu, et "Régénérer" est là.
2. Sur "Le coffre est verrouillé" ouvrez "Mot de passe principal oublié ?", saisissez la clé et un nouveau mot de passe d'au moins 12 caractères. "Enregistrez votre nouvelle clé de récupération" apparaît.
3. Sur Free, "Appareils de confiance" ne s'active pas, et le texte mentionne un forfait payant.
4. Sur Enterprise, avec deux appareils de confiance, le commutateur "Appareils de confiance" s'active. Avec trois contacts confirmés le statut des contacts est "Prêt".

## Étapes suivantes

- [Appareils](./devices.md)
- [Déverrouillage](./unlock.md)
- [Forfaits](../plans.md)
- [Changer de forfait](../workspace/plan.md)
