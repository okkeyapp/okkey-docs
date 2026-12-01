---
title: Première configuration
sidebar_position: 1
plans: [free, enterprise]
---

# Première configuration

Tant qu'Okkey n'a pas d'utilisateurs, le premier compte est créé sans e-mail. Le mail n'est pas requis pour cette étape.

Une fois qu'un compte existe et que le mail est actif, la connexion avec la même adresse utilise un code à usage unique. Tant que le mail n'a pas passé un message de test, le mot de passe principal s'ouvre après l'adresse e-mail. Le code de confirmation est dans les logs du worker. Voir [E-mail](../install/email.md).

## Écrans

1. "Bienvenue sur Okkey". Champ "E-mail", bouton "Se connecter".
2. Si des utilisateurs existent déjà et que le mail est actif : "Code de confirmation", 6 chiffres. Si le mail est inactif : le mot de passe principal et le bouton "Se connecter". Le code de confirmation est dans les logs du worker.
3. "S'inscrire avec Okkey". Champs : "Prénom", "Nom", "Mot de passe principal", "Répéter le mot de passe principal". Le mot de passe a au moins 12 caractères, et les deux mots de passe doivent correspondre. Bouton "S'inscrire".
4. "Enregistrez votre clé de récupération". Vous pouvez "Copier" la clé ou "Télécharger le PDF".
5. "Le coffre est verrouillé". Champ "Mot de passe principal", bouton "Déverrouiller". Le coffre s'ouvre après le déverrouillage.

:::warning
Enregistrez la clé de récupération avant "Suivant". Après cela l'écran ne la montrera plus, et le serveur ne peut pas restaurer la clé.
:::

L'inscription crée un espace de travail nommé "Personnel" et un "Coffre personnel". Un second espace de travail ne peut pas être créé. Le forfait de cette installation est Free. Un collaborateur Okkey active Enterprise. Voir [Forfaits](../plans.md).
Une nouvelle connexion sur cet appareil ouvre le même écran "Le coffre est verrouillé". Le menu du compte a "Mes paramètres", "Paramètres de l'appareil" et "Se déconnecter". La langue se change dans l'en-tête. "Changer de serveur" est dans l'extension.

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
