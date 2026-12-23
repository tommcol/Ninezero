# Décisions
- Dépôt dédié Ninezero; conserver l'adresse Cloudflare cap-zero.
- Si annonce échouée (adversaire inférieur ou égal), annonceur +25, tous les autres 0. Implémenté et testé dans `game.mjs` (`ruleVersion 8`).
- Cartes adverses visibles sous forme de dos de cartes, cartes centrales plus larges, gagnant de manche surligné jaune. Implémenté dans `ui.mjs` (Version 16).
- Optimisation IA : conserver les cinq documents existants, recherche ciblée native (rg/git grep si disponibles), aucun nouvel outil obligatoire. RTK OSS candidat seulement après test de compatibilité, sécurité et conservation des erreurs; ne pas installer sur le Worker. La compression native de Codex est préférable à une couche de mémoire supplémentaire pour ce petit dépôt.
