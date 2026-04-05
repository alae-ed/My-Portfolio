# MyPortfolio – Créateur de CV professionnels optimisés pour les ATS

MyPortfolio est une application web élégante, entièrement hors ligne et côté client, conçue spécialement pour créer et gérer des CV professionnels, optimisés pour les systèmes de suivi des candidatures (ATS). Ce projet repose sur trois piliers : la rapidité, le respect strict de la confidentialité des données et une interface moderne et esthétique, inspirée du style Glassmorphism.

## Fonctionnalités principales

- **Stockage strictement côté client** : Toutes vos informations personnelles, expériences et compétences restent dans votre navigateur. Elles sont sauvegardées en toute sécurité dans le `localStorage` et ne quittent jamais votre appareil.
- **Conforme aux ATS** : Les CV générés évitent les éléments graphiques complexes qui pourraient perturber les scanners automatiques et garantir une lecture fiable de vos informations.
- **Support multilingue (i18n)** : Interface disponible en anglais, français et arabe, avec un basculement automatique en mode droite-à-gauche (RTL) lorsque l’arabe est sélectionné.
- **Gérez plusieurs CV** : Créez et enregistrez un nombre illimité de profils, chacun adapté à un poste ou secteur spécifique.
- **Génération PDF de qualité** : Utilisation de `html2pdf.js` pour une impression hors ligne précise et fidèle à l’écran.
- **Léger et rapide** : Développé sans frameworks JavaScript lourds, pour un chargement ultra-rapide, même sur des hébergements simples comme GitHub Pages.

## Structure du projet

```text
portfolio-test/
├── index.html          // Page d’accueil présentant les fonctionnalités
├── index.css           // Styles de la page d’accueil
├── create.html         // Page du formulaire de création de CV
├── create.css          // Mise en page du formulaire
├── create.js           // Logique dynamique des sections et sauvegarde
├── portfolios.html     // Tableau de bord listant tous les CV enregistrés
├── portfolios.js       // Récupération et affichage des données depuis localStorage
├── cv.html             // Aperçu final du CV, prêt à l’impression
├── cv.js               // Injection des données dans la mise en page A4
├── i18n.js             // Moteur de traduction avec dictionnaire unifié
├── images/             // Ressources et médias de l’interface
└── README.md
```

## Comment l’utiliser ?

Ouvrez simplement `index.html` dans un navigateur moderne. Aucune installation, base de données ou configuration d’API n’est nécessaire.
Cliquez sur **"Créer un portfolio"** pour commencer à remplir votre profil. Vos données sont enregistrées automatiquement au fur et à mesure.

> **Astuce** : Pour un rendu PDF optimal, utilisez le bouton **"Télécharger en PDF"** plutôt que le raccourci `Ctrl+P` (ou `Cmd+P` sur Mac).

## Technologies utilisées
- HTML5 / CSS3 / JavaScript natif (Vanilla JS)
- FontAwesome & Google Fonts (Outfit)
- html2pdf.js (pour l’export PDF haute fidélité)

---
*Conçu avec soin, pour les développeurs et les candidats qui visent l’excellence.*