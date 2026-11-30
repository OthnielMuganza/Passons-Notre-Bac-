# Passons Notre Bac — Version 4 (Supabase)

Application web responsive pour la promotion Génie Électrique — Bac 3.

## Configuration déjà intégrée
- Supabase Auth : inscription, connexion, session persistante et déconnexion.
- Lecture du profil et contrôle du rôle (`student`, `moderator`, `admin`) et du statut (`active`, `pending`).
- Bibliothèque : lecture des documents publiés et téléchargement via URL signée.
- Propositions étudiantes : envoi de fichiers dans `pnb-documents/submissions/<user-id>/...` et enregistrement dans `submissions`.
- Modération : lecture des propositions en attente, consultation du fichier, refus et publication.
- Lors de la publication, le fichier est copié vers `documents/...`, une ligne est créée dans `documents`, puis la proposition est marquée `approved`.

## Prérequis Supabase
Le projet utilise le bucket privé `pnb-documents` et les tables `profiles`, `documents` et `submissions` décrites pendant la configuration.
Les politiques RLS et Storage doivent être celles déjà installées dans le projet. Le compte du personnel doit avoir `role` égal à `admin` ou `moderator` et `status` égal à `active`.

## Utilisation
Ouvrir `index.html` dans un navigateur connecté à Internet. Pour une utilisation réelle, héberger le dossier sur un hébergeur HTTPS (par exemple Supabase Hosting alternatif / Netlify / Vercel) et configurer les URL de redirection Auth dans Supabase.

## Important
Cette version n'inclut pas encore la gestion des comptes et des rôles depuis l'interface, les notifications, ni une application Android native. Tester la publication avec un document non sensible avant de l'utiliser pour des archives importantes.
