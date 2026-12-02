---
title: Première configuration
sidebar_position: 1
plans: [free, enterprise]
---

# Première configuration

Sur self-hosted, tant que la configuration n'est pas terminée, ouvrez `/setup`. Le titre de l'écran est "Configuration initiale".

Le code de configuration à usage unique est affiché par l'installateur. Si vous ne l'avez pas, consultez les journaux de l'API. Saisissez le code sur une seule ligne dans le champ "Code de configuration", puis choisissez "Continuer".

Après 10 mauvaises tentatives, le code est bloqué. Redémarrez le service API pour le débloquer. Sur une installation normale, le même code d'installation fonctionne à nouveau après le redémarrage : son empreinte est conservée dans le fichier `.env`. Un nouveau code n'apparaît dans les journaux de l'API que si cette empreinte est absente de `.env`.

## Étapes de configuration

1. "Messagerie". Choisissez un modèle de fournisseur ou saisissez le SMTP à la main. "Envoyer un e-mail de test" vérifie le serveur et active le mail. Vous pouvez ignorer le mail avec "Ignorer pour l’instant". Plus tard : "Paramètres", "Messagerie". Voir [E-mail](../install/email.md).
2. "Serveur". Champ "URL publique de l’application" - l'URL de base publique utilisée dans les liens e-mail. La même adresse est nécessaire pour les invitations et la licence.
3. "Espace de travail". Nom de l'espace de travail, logo ou couleur facultatifs, "E-mail du propriétaire", "Prénom", "Nom (facultatif)". Facultativement "Inviter des membres (facultatif)" - les adresses sont saisies sous forme d'étiquettes. Bouton "Continuer".
4. "Mot de passe principal". Champs "Mot de passe principal" et "Répéter le mot de passe principal". Le mot de passe a au moins 12 caractères, et les deux mots de passe doivent correspondre. Bouton "S’inscrire".
5. "Clé de récupération". Vous pouvez "Copier" la clé ou "Télécharger le PDF". Ensuite, "Terminer la configuration".

:::warning
Enregistrez la clé de récupération avant "Terminer la configuration". Après cela, l'écran ne la montrera plus, et le serveur ne peut pas restaurer la clé.
:::

Si l'enregistrement de l'appareil échoue, l'écran affiche une erreur et le bouton "Réessayer". Les réponses des étapes précédentes restent disponibles tant que l'onglet reste ouvert.

Après "Terminer la configuration", l'écran "Le coffre est verrouillé" s'ouvre. Champ "Mot de passe principal", bouton "Déverrouiller". La liste des éléments ne s'ouvre pas seule : déverrouillez d'abord le coffre.

Cette étape crée un espace de travail portant le nom choisi et un "Coffre personnel". Un second espace de travail ne peut pas être créé. Le forfait de cette installation est Free. Un collaborateur Okkey active Enterprise. Voir [Forfaits](../plans.md). Les nouvelles personnes ne rejoignent que sur invitation.

Une nouvelle connexion sur cet appareil ouvre le même écran "Le coffre est verrouillé". Le menu du compte a "Mes paramètres", "Paramètres de l’appareil" et "Se déconnecter". La langue se change dans l'en-tête. "Changer de serveur" est dans l'extension.

Une fois qu'un compte existe et que le mail est actif, la connexion avec la même adresse utilise un code à usage unique. Tant que le mail n'a pas passé un message de test, le mot de passe principal s'ouvre après l'adresse e-mail. Le code de confirmation est dans les logs du worker. Voir [E-mail](../install/email.md).

## Conseils

Dans la barre latérale, entre "Documentation" et le menu du compte, il y a un bloc "Conseils". Les flèches "Conseil précédent" et "Conseil suivant" parcourent les étapes non terminées. "Masquer les conseils" cache le bloc pour cet utilisateur dans ce navigateur.

Les conseils sont :

- "Configurer un PIN" - ouvre "Déverrouiller". Voir [Déverrouillage](../account/unlock.md).
- "Activer l'authentification à deux facteurs" - ouvre "Authentification 2FA". Voir [Authentification à deux facteurs](../account/two-factor.md).
- "Verrouiller le coffre lorsque l'appareil se verrouille" - ouvre "Sécurité". Voir [Déverrouillage](../account/unlock.md).
- "Configurer l'e-mail du serveur" - propriétaire uniquement, self-host uniquement, et seulement tant que le mail est inactif ; ouvre "Messagerie". Voir [E-mail](../install/email.md).

Un conseil terminé disparaît. Le PIN et le verrouillage du coffre sont des réglages par appareil, donc les conseils peuvent réapparaître dans un autre navigateur.

## Étapes suivantes

- [Paramètres](../account/index.md)
- [Coffres](../workspace/vaults.md)
- [Éléments](../items/index.md)
- [Extension de navigateur](../apps/extension.md)
