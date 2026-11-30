# Architecture centrale obligatoire — Ma Gestion Web

> **Cette application est une interface connectée. Mon Univers est l'unique cerveau, stockage et système de gestion.**

Ma Gestion Web sert à consulter, saisir, modifier et utiliser les éléments de son domaine : le travail et l'activité professionnelle.

Aucun programme métier, fichier, donnée, compte, paramètre ou sauvegarde ne doit être conservé de façon autonome dans ce dépôt ou dans l'infrastructure de cette application. Toutes les opérations persistantes passent par le projet central Mon Univers (`lsvfgknxxbhpsgptfxwt`) avec l'espace strictement réservé `ma-gestion-web`.

Le contenu de cet espace reste isolé des trois autres applications. La consultation et le travail peuvent se faire depuis cette interface ou depuis Mon Univers ; les enregistrements et sauvegardes sont centralisés dans Mon Univers.

Ne pas utiliser un ancien projet Supabase, une base indépendante, IndexedDB ou localStorage comme stockage métier ou sauvegarde. Un cache temporaire n'est permis que s'il n'est pas la source de vérité, s'il est synchronisé et s'il ne contient pas une copie persistante autonome.

Avant toute modification, lire cette charte et vérifier que chaque lecture/écriture utilise les services centraux, l'espace `ma-gestion-web`, et les politiques de sécurité correspondantes. Ne jamais couper un ancien stockage avant migration et vérification des données utiles.

Publication : GitHub et Cloudflare uniquement. Pas de Vercel ni Netlify.
