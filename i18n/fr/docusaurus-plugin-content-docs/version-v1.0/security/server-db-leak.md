---
title: Fuite de la base serveur
sidebar_position: 6
plans: [free, enterprise]
---

# Si la base serveur ou une sauvegarde fuit

:::note
depuis 1.0.0-beta.3
:::

La clé du coffre est assemblée sur votre appareil à partir de trois parts. Elle n'est jamais stockée entière.

- La part serveur est stockée sur le serveur. Cette part seule ne peut pas ouvrir le coffre.
- La part appareil est stockée sur le serveur uniquement sous forme scellée. Elle peut être ouverte avec une clé qui reste sur l'appareil.
- La part mot de passe est dérivée du mot de passe principal sur l'appareil. Le mot de passe lui-même et cette part ne quittent pas l'appareil.

Ainsi, une fuite de la base serveur ou d'une sauvegarde serveur ne permet à personne de forcer le mot de passe principal hors ligne. Le dump contient le texte chiffré des éléments et la part serveur, mais sans la part appareil la clé du coffre ne peut pas être reconstruite, et un mot de passe deviné ne peut pas être vérifié contre le dump.

Cela ne signifie pas que le coffre est protégé dans toutes les situations.

- Si un attaquant contrôle pleinement le serveur et substitue le client web, il peut obtenir le mot de passe principal ou la clé quand vous déverrouillez le coffre dans le navigateur.
- Cette conception ne protège pas contre des logiciels malveillants sur votre appareil.

Ceci est une beta. Un audit de sécurité indépendant n'a pas été réalisé.

## Étapes suivantes

- [Protection](./keys.md)
- [Zero-knowledge](./zero-knowledge.md)
- [Prêt pour le Q-Day](./qday.md)
- [Open source](./open-source.md)
