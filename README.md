# 🎬 Ghibliothèque 🏯

Le studio Ghibli a produit des films d'animation extraordinaires, et nous allons créer un site pour les mettre en valeur ! Le but est de développer un site de présentation élégant pour ces merveilleux films d'animation japonais. ✨

## 🚀 Étape 1 : Mise en place serveur Express

Cette étape consiste à configurer votre projet Node.js et Express.
Vous devrez initialiser un nouveau projet,
configurer Express et créer un serveur web de base capable de répondre à une requête HTTP simple.

## 📁 Étape 2 : Mise en place d'un dossier statique

Pour gérer les fichiers de style (CSS) et les images, vous devrez créer un dossier dédié aux ressources statiques et
configurer Express pour qu'il les serve correctement.
Cela permettra à votre site d'afficher le style et les visuels fournis.

## 🖌️ Étape 3 : Mise en place de EJS et du dossier views

Cette étape vous guide dans l'intégration d'EJS (Embedded JavaScript) comme moteur de template.
Vous devrez configurer Express pour utiliser EJS et organiser vos fichiers de "vue" (vos pages HTML converties en EJS) dans un dossier spécifique.
La route principale sera ensuite modifiée pour rendre une vue EJS.

## 📊 Étape 4 : Intégration des données

Vous allez intégrer les données des films Ghibli dans votre application.
Cela implique d'importer un fichier JavaScript contenant ces données dans votre fichier de serveur principal.

## 🏠 Étape 5 : Amélioration de la page d'accueil

Il s'agit de rendre la page d'accueil dynamique.
Vous devrez préparer un ensemble limité de films à partir de vos données et les transmettre à la vue de la page d'accueil.
Ensuite, modifiez la vue pour afficher ces informations de manière appropriée.

## 🎞️ Étape 6 : Création de la page liste des films

Cette étape consiste à créer une page dédiée à la liste complète de tous les films.
Vous devrez définir une nouvelle route qui rendra une vue EJS spécifiquement conçue pour afficher l'intégralité de votre collection de films.

## 🔍 Étape 7 : Création de la route paramétrée

Vous allez créer une route dynamique pour afficher les détails de chaque film individuel.
Cette route utilisera un paramètre dans l'URL (comme l'ID du film) pour récupérer les informations spécifiques à un film et les afficher dans une vue dédiée.

## ⚙️ Étape 8 : Gestion des erreurs pour la route paramétrée

Cette étape améliore la robustesse de votre application en gérant les cas où un film demandé via la route paramétrée n'existe pas.
Vous devrez renvoyer un statut d'erreur approprié et afficher une page d'erreur personnalisée pour informer l'utilisateur.

## 🧩 Factorisation avec des partials

Pour optimiser le code et le rendre plus maintenable, vous identifierez les sections communes à plusieurs pages (comme l'en-tête ou le pied de page).
Ces sections seront extraites dans des fichiers EJS séparés, appelés "partials", et incluses là où nécessaire dans vos autres vues.

## 🧩 Bonus - Compléments

Si vous avez terminé les étapes précédentes, félicitations !
Voici quelques défis supplémentaires pour améliorer votre projet :

1. Afficher le nombre total de films à côté du lien "Films" dans la navigation.
2. Formater la durée des films en H:mm au lieu du nombre total de minutes.
3. Ajouter un indicateur "🆕" à côté de la date de sortie pour les films les plus récents sur la page de détail.
4. Tronquer les descriptions des films sur les pages d'accueil et de liste pour n'afficher que les 60 premiers caractères.
5. Optimiser la structure de l'affichage d'un film pour éviter la répétition de code entre la page d'accueil et la liste des films.

Bonne chance dans votre voyage au pays des films Ghibli ! 🐉✨
