---
title: Authentification à deux facteurs
sidebar_position: 3
plans: [free, enterprise]
---

# Authentification à deux facteurs {#two-factor-authentication}

Le second facteur signifie qu'un code par e-mail, ou le mot de passe principal, ne suffit pas pour se connecter. L'élément de menu est "Authentification 2FA", et le titre de page est "Authentification à deux facteurs". L'adresse est `?popup=settings|twoFactor`. Disponible sur Free et sur Enterprise.

## L'activer

1. Activez "Application d'authentification". La légende indique qu'une application tierce, par exemple Google Authenticator, génère des codes à usage unique.
2. La fenêtre "Configurer l'authenticator" dit "Scannez le code QR dans votre application d'authentification ou saisissez le code secret manuellement". Le champ est "Code secret". Les boutons sont "Copier le code secret" et "Suivant".
3. La fenêtre "Confirmer la 2FA" dit "Saisissez le code à 6 chiffres de votre application d'authentification". Le champ est "Code de confirmation". Le bouton est "Confirmer".

Un mauvais code : "Code de confirmation non valide". Si la session de configuration a expiré : "La session de configuration a expiré. Recommencez".

Après confirmation, "Codes de secours" apparaissent. Ce sont des codes à usage unique lorsque l'application n'est pas à portée de main. Il y en a 10 par défaut. L'écran affiche "Codes restants : N", "Copier" et "Télécharger le PDF". Le titre du PDF est "Codes de récupération de secours". Le texte indique que chaque code ne fonctionne qu'une fois.

## Régénérer et désactiver

"Régénérer" ouvre "Régénérer les codes de secours". Il demande un code de l'application. L'avertissement est "Après la régénération des codes, les anciens codes ne fonctionneront plus". Le toast est "Codes de secours générés".

"Désactiver la 2FA" demande un code de l'application. Le bouton est "Désactiver".

## Comment vérifier

1. Activez "Application d'authentification", saisissez un code de l'application et atteignez "Codes de secours". "Télécharger le PDF" enregistre un fichier.
2. Déconnectez-vous et reconnectez-vous. Quand le mail est actif, "Authentification à deux facteurs" s'ouvre après le code e-mail : le champ "Code 2FA" et le bouton "Vérifier". Tant que le mail est inactif, le même écran s'ouvre après le mot de passe principal. "Utiliser plutôt un code de secours" passe à "Code de secours". Le même code de secours ne fonctionne pas une seconde fois.
3. "Désactiver" avec un code de l'application coupe le second facteur. La connexion suivante, quand le mail est actif, se termine avec le code e-mail. Quand le mail est inactif, elle se termine avec le mot de passe principal (le code de confirmation est dans les logs du worker), et ensuite vous pouvez voir "Ajouter une application d'authentification ?".

## Étapes suivantes

- [Profil](./profile.md)
- [Récupération](./recovery.md)
- [Déverrouillage](./unlock.md)
