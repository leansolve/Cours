# Déploiement du livre « Sécurité des SI » sur leansolve/Cours

1. Sur github.com/leansolve/Cours : Add file > Upload files.
2. Glisser le dossier `securite-si/` et le fichier `index.html` (il remplace l'accueil et ajoute la carte du livre).
3. Commit sur `main`. GitHub Pages republie en 1 à 2 minutes :
   https://leansolve.github.io/Cours/securite-si/

## Connexion au tableau de bord
- Rien à configurer : le livre charge `../analytics-config.js` (même endpoint Apps Script que les livres de Management de projet).
- Dans `dashboard/`, le filtre Cours affiche `securite-si`, et le filtre Partie affiche `partie-1` à `partie-4` (`general` pour la couverture, le sommaire, le quiz final et les sources).
- « Maîtrise par chapitre » regroupe les réponses par « Ch. N · titre ». Les questions des évaluations apparaissent comme « Vérification », celles du quiz comme « Quiz final ».
- Vérification : ouvrir le livre, tourner quelques pages, répondre à une question, puis attendre environ 15 s ou fermer l'onglet. Actualiser ensuite le tableau de bord.
- En local (file://), le suivi est désactivé.
