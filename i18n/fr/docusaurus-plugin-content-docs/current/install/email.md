---
title: E-mail
sidebar_position: 5
plans: [free, enterprise]
---

# E-mail

La messagerie sert aux codes de connexion, aux invitations par e-mail et à la demande de forfait. Les liens d'invitation n'ont pas besoin de messagerie. Cette page concerne Free et Enterprise sur votre machine.

Dans l'assistant de configuration, vous pouvez ignorer l'étape "Messagerie". Voir [Première configuration](../getting-started/first-setup.md).

La messagerie n'est active qu'après la réussite d'un message de test. Jusque-là, les codes de connexion ne sont pas envoyés par e-mail.

## Modèles dans l'assistant

Les modèles SMTP n'existent que dans l'étape "Messagerie" de l'assistant : "SMTP personnalisé", Gmail, Outlook / Microsoft 365, Amazon SES, Mailgun, SendGrid, Postmark. Les modèles utilisent le port 587 et STARTTLS. Pour SendGrid, le champ "Nom d'utilisateur" est prérempli avec `apikey`. Dans "Paramètres", "Messagerie", il n'y a pas de modèles : vous saisissez les champs à la main.

## Tant que la messagerie n'est pas active

L'installateur écrit `EMAIL_PROVIDER=logger` dans `.env`. Cette valeur seule n'active pas la messagerie.

La première fois que vous ouvrez "Messagerie", les champs peuvent être remplis depuis `.env` : `EMAIL_SMTP_HOST`, `EMAIL_SMTP_PORT`, `EMAIL_SMTP_SECURE`, `EMAIL_SMTP_USER`, `EMAIL_SMTP_PASSWORD`, `EMAIL_FROM` et `PUBLIC_APP_URL`. Le statut reste inactif. Après le premier enregistrement, les champs vides ne sont plus remplis depuis `.env`.

La connexion suivante, tant que la messagerie est inactive, utilise le mot de passe principal. Après l'adresse e-mail, "Bienvenue sur Okkey" s'ouvre. Le texte est : "Comme SMTP n'est pas configuré ou n'est pas actif, connectez-vous avec votre mot de passe principal. Il reste sur cet appareil." Le champ est "Mot de passe principal", le bouton est "Se connecter". "Se connecter avec un code e-mail" ouvre l'écran du code. "Saisir un autre e-mail" revient à l'adresse.

Un mauvais mot de passe indique : "Impossible de se connecter. Vérifiez votre e-mail et votre mot de passe principal, ou utilisez un code e-mail." Trop de tentatives : "Trop de tentatives. Attendez un peu et réessayez." Lorsque la messagerie est déjà active, cet écran dit : "Ce serveur exige un code e-mail."

Si le second facteur n'est pas encore activé, une connexion réussie avec le mot de passe principal ouvre "Ajouter une application d'authentification ?". Le texte est : "L'e-mail n'est pas configuré sur ce serveur. Une application d'authentification constitue une seconde étape si quelqu'un apprend votre mot de passe principal." Les boutons sont "Configurer l'authenticator" et "Pas maintenant". Si le second facteur est déjà activé, [l'authentification à deux facteurs](../account/two-factor.md) s'ouvre immédiatement.

Sur l'écran du code, tant que la messagerie est inactive, un avis indique : "La messagerie n'est pas configurée sur ce serveur. Le code de confirmation se trouve dans les journaux du worker." En dessous : "Exécutez :" et la commande `docker compose logs worker`, ainsi que le lien "connectez-vous avec votre mot de passe principal".

Une invitation n'est pas enregistrée lorsque l'adresse publique de l'application manque. Tant que la messagerie est inactive, une invitation par e-mail est enregistrée avec le statut "Envoi en attente", et le message n'est pas envoyé via SMTP. Au-dessus du formulaire sur l'onglet "E-mail", un avis indique : "La messagerie n'est pas configurée. Les invitations seront envoyées lorsque la messagerie fonctionnera. Vous pouvez toujours créer des liens d'invitation." L'avis renvoie vers "Configurer la messagerie". Après un message de test réussi, les invitations en attente non expirées sont envoyées d'elles-mêmes. La liste a "Renvoyer" et "Copier le lien d'invitation". Chaque pression sur "Copier le lien d'invitation" crée un nouveau lien ; le précédent, y compris celui de l'e-mail, cesse de fonctionner. La date d'expiration de l'invitation n'est pas prolongée. "Renvoyer" émet aussi un nouveau lien. Le lien donne accès à l'acceptation de l'invitation. Transmettez-le uniquement au destinataire, en personne. Le lien dure 14 jours. Inviter par lien n'a pas besoin de messagerie - voir [Membres](../workspace/members.md). Une demande de forfait tant que la messagerie est inactive ouvre un message préparé dans le programme de messagerie, adressé à `OKKEY_SALES_EMAIL` depuis `.env`. Cette adresse n'est pas un champ dans "Messagerie". Voir [Changer de forfait](../workspace/plan.md).

## Messagerie dans les paramètres

La section n'est affichée que sur self-hosted. Ouvrez "Paramètres", puis "Messagerie". Dans le menu, elle se situe entre "Général" et "Éléments".

L'élément est visible lorsque le rôle autorise la ligne "Messagerie". "Propriétaire" et "Administrateur" l'ont activée. "Utilisateur" n'a pas de paramètres d'espace de travail. Sur Enterprise, la même ligne peut être accordée à un rôle personnalisé. Si le rôle ne peut que consulter, les champs sont visibles mais non modifiables, et le bouton de test est absent.

Le titre est "Messagerie". La légende est "Configurez l'e-mail sortant pour les codes de connexion, les invitations à l'espace de travail et les autres notifications."

Au-dessus des champs se trouve le statut. Messagerie active : "La messagerie est active : les codes de connexion et les notifications sont envoyés via SMTP." Inactive : "La messagerie est inactive : SMTP n'est pas vérifié ou le test a échoué." Pendant le chargement : "Chargement des paramètres de messagerie du serveur…". S'ils ne se chargent pas : "Impossible de charger les paramètres de messagerie du serveur".

| Champ | Libellé |
| --- | --- |
| "Hôte SMTP" | "Nom d'hôte ou IP du serveur SMTP utilisé pour envoyer les e-mails." |
| "Port" | "Port SMTP (1-65535). Les valeurs courantes sont 587 ou 465." Une valeur qui n'est pas un entier dans cette plage : "Le port doit être un entier de 1 à 65535". |
| "Chiffrement" | "Aucun", "STARTTLS" ou "TLS". La légende est "Comment la connexion au serveur SMTP est chiffrée." |
| "Nom d'utilisateur" | "Nom d'utilisateur d'authentification SMTP, si le serveur en exige un." |
| "Mot de passe" | "Mot de passe SMTP pour s'authentifier auprès du serveur de messagerie." Si un mot de passe est déjà enregistré, le champ est remplacé par le bouton "Changer le mot de passe" et l'icône "Effacer le mot de passe enregistré". Un nouveau mot de passe utilise "Saisir un nouveau mot de passe". |
| "Adresse de l'expéditeur" | "Adresse d'expéditeur utilisée pour les e-mails système." |
| "URL publique de l'application" | "URL de base publique utilisée dans les liens des e-mails." |

Il n'y a pas de bouton "Enregistrer" séparé. "Envoyer un e-mail de test" vérifie le serveur et enregistre les champs. Pendant l'envoi, le libellé compte à rebours : "Envoi… \{seconds\}", à partir de 30. Succès : le toast "E-mail de test envoyé ; la messagerie est active". Le message part vers l'e-mail de la personne qui a cliqué. L'objet est "Okkey SMTP test". Le statut devient actif.

Si le message ne part pas, l'alerte est "Échec du test". Le texte est : "Le message n'a pas été envoyé. Vous pouvez enregistrer les paramètres sans activer la messagerie - les codes de connexion par e-mail restent désactivés jusqu'à ce qu'un test réussisse." "Enregistrer quand même" apparaît à côté. Le toast est "Paramètres de messagerie du serveur enregistrés". La messagerie reste inactive. Un enregistrement échoué indique "Impossible d'enregistrer les paramètres de messagerie du serveur". Un envoi échoué indique "Impossible d'envoyer l'e-mail de test". Pas de réponse en 30 secondes : "Impossible de se connecter à SMTP dans les 30 secondes. Vérifiez l'hôte, le port et le chiffrement."

Le test nécessite un hôte et une adresse d'expéditeur. Le mot de passe dans la base est scellé avec `SESSION_SECRET`. La réponse du serveur ne renvoie pas le mot de passe lui-même.

## Si le mot de passe SMTP ne peut plus être lu

Le mot de passe dans les paramètres s'ouvre avec une clé issue de `SESSION_SECRET`. Après un changement de ce secret, l'ancienne valeur ne s'ouvre plus. Au-dessus des champs vous voyez : "Le mot de passe SMTP enregistré ne peut pas être lu après un changement de secret serveur. Veuillez le saisir à nouveau."

Saisissez à nouveau le mot de passe et renvoyez l'e-mail de test. L'icône "Effacer le mot de passe enregistré" retire le mot de passe enregistré au prochain test, ou lorsque vous choisissez "Enregistrer quand même".

## Invitations et le worker

Une invitation nécessite l'adresse publique de l'application. Le lien dans le message dure 14 jours. Tant que la messagerie est inactive, une invitation par e-mail attend avec le statut "Envoi en attente". Après un message de test réussi, ces invitations sont envoyées d'elles-mêmes si elles n'ont pas expiré. Le message est envoyé via SMTP lorsque la messagerie est active. Inviter par lien n'utilise pas la messagerie, mais l'URL publique de l'application reste requise. Voir [Membres](../workspace/members.md).

Tant que la messagerie est inactive, le propriétaire de l'espace de travail sur self-hosted peut voir l'astuce de barre latérale "Configurer l'e-mail du serveur" - elle ouvre cette section. Voir [Première configuration](../getting-started/first-setup.md).

L'API place les messages dans une file Redis. Le worker les envoie. Si le worker est arrêté, les messages attendent dans la file.

Le même worker supprime ce qui a expiré :

- une fois par heure, il supprime les éléments restés dans la corbeille plus longtemps que la rétention de l'espace de travail, et leurs fichiers ;
- une fois par minute, il supprime les capsules dont l'heure de suppression est passée, et les fichiers associés.

La rétention de la corbeille se règle dans "Paramètres", "Éléments". Voir [Paramètres de l'espace de travail](../workspace/index.md).

## Comment vérifier

1. Connectez-vous en tant que "Propriétaire" ou "Administrateur". "Paramètres" montre "Messagerie" entre "Général" et "Éléments". "Utilisateur" n'a pas d'élément "Paramètres".
2. Jusqu'à la réussite d'un test, le statut dit "La messagerie est inactive : SMTP n'est pas vérifié ou le test a échoué." La connexion suivante ouvre le mot de passe principal. Le code de confirmation est dans les journaux du worker : `docker compose logs worker`.
3. Remplissez l'hôte, le port, le chiffrement et l'expéditeur. Choisissez "Envoyer un e-mail de test". La boîte de la personne qui a cliqué reçoit "Okkey SMTP test". Le toast est "E-mail de test envoyé ; la messagerie est active". La connexion suivante demande 6 chiffres.
4. `docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps` montre `worker` comme running.

## Étapes suivantes

- [Étapes d'installation](./free.md)
- [Membres](../workspace/members.md)
- [Changer de forfait](../workspace/plan.md)
- [Première configuration](../getting-started/first-setup.md)
- [Si l'installation s'arrête](./troubleshooting.md)
