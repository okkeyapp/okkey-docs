---
title: Zero-knowledge
sidebar_position: 4
plans: [free, enterprise]
---

# Zero-knowledge

Le serveur ne voit pas les éléments déchiffrés, le mot de passe principal ni la clé entière du coffre. Le chiffrement et le déchiffrement s'exécutent sur votre appareil. Un administrateur serveur ne peut pas non plus lire le contenu des coffres.

Comment les données du coffre circulent :

1. L'appareil chiffre l'élément.
2. Le serveur stocke le texte chiffré.
3. L'appareil déchiffre l'élément quand vous ouvrez le coffre.

## Ce qui est stocké sur le serveur

- Les comptes, les appareils et les détails des coffres.
- Les sessions et la file d'attente du mail.
- Les fichiers chiffrés.

Depuis 1.0.0-beta.3 la part appareil est stockée sur le serveur uniquement sous forme scellée. Une fuite de la base serveur ou d'une sauvegarde serveur ne permet à personne de forcer le mot de passe principal hors ligne. Voir [Fuite de la base serveur](./server-db-leak.md).

Le serveur crée le code de connexion et l'envoie par e-mail quand le mail est actif. Si le mail n'est pas configuré sur ce serveur, le code de confirmation est dans les logs du worker. Exécutez `docker compose logs worker`. Ou connectez-vous avec votre mot de passe principal. Voir [E-mail](../install/email.md). Le code de connexion est séparé du contenu du coffre.

Pour les capsules, le pays et la ville d'une demande sont résolus sur le serveur lui-même lorsque cette fonction est activée. L'adresse du demandeur n'est pas envoyée à un tiers. Sur une installation normale cette fonction est désactivée.

Une vérification de mot de passe compromis n'envoie que le début d'un hachage. Le mot de passe complet ne fait pas partie de la demande.

Le forfait Enterprise ne change pas le chiffrement.

## Étapes suivantes

- [Protection](./keys.md)
- [Fuite de la base serveur](./server-db-leak.md)
- [Open source](./open-source.md)
- [Surveillance](../monitoring.md)
- [Capsules](../capsules.md)
