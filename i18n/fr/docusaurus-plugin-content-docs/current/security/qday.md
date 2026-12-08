---
title: Prêt pour le Q-Day
sidebar_position: 2
plans: [free, enterprise]
---

# Prêt pour le Q-Day

Les nouveaux éléments sont chiffrés avec un hybride d'un schéma classique et d'un schéma post-quantique. Un profil plus faible n'est pas utilisé pour les nouveaux éléments. Le forfait Enterprise ne change pas ce chiffrement.

L'élément reste protégé même si l'un des schémas s'affaiblit avec le temps.

## Ce qui chiffre les données

- Le mot de passe principal devient une clé via Argon2id.
- Le contenu des éléments, les pièces jointes et les capsules sont chiffrés avec XChaCha20-Poly1305.
- La protection hybride utilise X25519 et ML-KEM-768.
- Les actions importantes d'accès au coffre sont signées avec Ed25519 avec une liaison post-quantique.

Le chiffrement s'exécute sur votre appareil.

## Étapes suivantes

- [Protection](./keys.md)
- [Zero-knowledge](./zero-knowledge.md)
- [Étapes d'installation](../install/free.md)
