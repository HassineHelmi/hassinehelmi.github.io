import type { CaseStudy } from './types';

/**
 * Iron ERP case study. Facts come from the product's repositories (API, admin panel, K40 agent,
 * MCP server). Screenshots were taken on a local copy filled with sample data for a fictional
 * company (dashboard sales were sample deliveries spread over a year); images live in public/img/iron-erp-*.
 */
export const ironErp: CaseStudy = {
  slug: 'iron-erp',
  index: '01',
  title: 'Iron ERP',
  type: { en: 'ERP for textile trading', fr: 'ERP pour le négoce textile' },
  tagline: {
    en: 'One system for a textile trading company: imports, rolls in stock, sales, invoices and staff attendance.',
    fr: 'Un seul système pour une entreprise de négoce textile : imports, rouleaux en stock, ventes, factures et présence du personnel.',
  },
  intro: {
    en: 'Iron ERP runs a **textile trading company** from one **web admin**: purchase orders and **container imports**, fabric **rolls traced by barcode**, sales, **invoices** and **staff attendance** read from a **ZKTeco clock**. It also has an **MCP server**, so the owner can **ask Claude** about the business in plain words.',
    fr: "Iron ERP gère une **entreprise de négoce textile** depuis une **administration web** : bons de commande et **imports par conteneur**, **rouleaux tracés par code-barres**, ventes, **factures** et **présence du personnel** lue depuis une **pointeuse ZKTeco**. Il dispose aussi d'un **serveur MCP** : le gérant peut **interroger Claude** sur l'activité en langage courant.",
  },
  links: {
    demo: 'https://iron-erp.staging.moonify-tech.com/',
  },
  cover: { src: '/img/iron-erp-cover.webp', width: 1920, height: 1200 },
  facts: [
    { label: { en: 'Role', fr: 'Rôle' }, value: { en: 'Full-stack developer', fr: 'Développeur full-stack' } },
    { label: { en: 'Industry', fr: 'Secteur' }, value: { en: 'Textile trading', fr: 'Négoce textile' } },
    {
      label: { en: 'Surfaces', fr: 'Interfaces' },
      value: { en: 'Web · Windows agent · Claude', fr: 'Web · Agent Windows · Claude' },
    },
    {
      label: { en: 'Languages', fr: 'Langues' },
      value: { en: 'French · English · Arabic', fr: 'Français · Anglais · Arabe' },
    },
  ],
  overview: {
    title: { en: 'Overview', fr: 'Aperçu' },
    body: [
      {
        en: 'A textile trader buys fabric abroad, receives it by **container**, stores it **roll by roll** in several warehouses, sells it to garment makers and invoices it. Iron ERP follows each step, so a roll can be traced from the supplier’s order to the client’s invoice.',
        fr: "Un négociant textile achète du tissu à l'étranger, le reçoit par **conteneur**, le stocke **rouleau par rouleau** dans plusieurs entrepôts, le vend aux confectionneurs et le facture. Iron ERP suit chaque étape : un rouleau se retrace de la commande fournisseur jusqu'à la facture client.",
      },
      {
        en: 'The same system now handles **staff attendance**. A **ZKTeco K40** clock at the gate records each badge, a small **Windows agent** sends the punches to the ERP, and the ERP turns them into **worked hours** per employee and per day.',
        fr: "Le même système gère désormais la **présence du personnel**. Une pointeuse **ZKTeco K40** à l'entrée enregistre chaque badge, un petit **agent Windows** envoie les pointages à l'ERP, et l'ERP en tire les **heures travaillées** par employé et par jour.",
      },
      {
        en: 'It is built on **NestJS**, **Prisma** and **PostgreSQL**, with a **React** admin panel. I work on it as a **full-stack developer**.',
        fr: "Il repose sur **NestJS**, **Prisma** et **PostgreSQL**, avec une administration en **React**. J'y travaille comme **développeur full-stack**.",
      },
    ],
  },
  numbers: [
    {
      value: '50+',
      label: { en: 'data resources in one admin panel', fr: 'ressources de données dans une administration' },
    },
    {
      value: '4',
      label: {
        en: 'kinds of work schedule, from shift rotations to part-time',
        fr: 'types de planning, des rotations au temps partiel',
      },
    },
    {
      value: '17',
      label: {
        en: 'read-only tools Claude can use on the ERP',
        fr: "outils en lecture seule que Claude peut utiliser sur l'ERP",
      },
    },
    { value: '3', label: { en: 'languages: French, English, Arabic', fr: 'langues : français, anglais, arabe' } },
  ],
  platform: {
    title: { en: 'How it fits together', fr: "Comment l'ensemble s'articule" },
    summary: { en: 'Four pieces, one database.', fr: 'Quatre briques, une seule base.' },
    parts: [
      {
        icon: 'web',
        name: { en: 'Admin panel', fr: 'Administration' },
        body: {
          en: 'Lists, filters, detail tabs and an audit trail for every resource, plus custom screens for the dashboard and attendance.',
          fr: 'Listes, filtres, onglets de détail et historique pour chaque ressource, plus des écrans dédiés au tableau de bord et à la présence.',
        },
        stack: ['React', 'TypeScript', 'Vite'],
      },
      {
        icon: 'api',
        name: { en: 'API', fr: 'API' },
        body: {
          en: 'The business rules, a background worker that computes attendance, and the endpoints the clock agent talks to.',
          fr: "Les règles métier, un worker qui calcule la présence, et les endpoints qu'utilise l'agent de la pointeuse.",
        },
        stack: ['NestJS', 'Node.js', 'Prisma', 'PostgreSQL', 'Redis'],
      },
      {
        icon: 'device',
        name: { en: 'K40 Reader', fr: 'K40 Reader' },
        body: {
          en: 'A Windows app beside the clock. It reads users and punches over the local network, uploads them to the ERP and exports CSV or JSON. It never writes to the device.',
          fr: "Une application Windows à côté de la pointeuse. Elle lit utilisateurs et pointages sur le réseau local, les envoie à l'ERP et exporte en CSV ou JSON. Elle n'écrit jamais sur l'appareil.",
        },
        stack: ['Electron', 'React', 'node-zklib'],
      },
      {
        icon: 'ai',
        name: { en: 'MCP server', fr: 'Serveur MCP' },
        body: {
          en: 'Connects Claude to the ERP. Read-only tools for records and reports, behind an OAuth sign-in.',
          fr: "Relie Claude à l'ERP. Des outils en lecture seule pour les fiches et les rapports, derrière une connexion OAuth.",
        },
        stack: ['MCP', 'OAuth 2.0', 'TypeScript'],
      },
    ],
  },
  chapters: [
    {
      id: 'dashboard',
      icon: 'chart',
      title: { en: 'The dashboard', fr: 'Le tableau de bord' },
      summary: {
        en: 'Sales, stock and the supply chain in charts, for any period.',
        fr: "Ventes, stock et chaîne d'approvisionnement en graphiques, sur n'importe quelle période.",
      },
      features: [
        {
          images: [{ src: '/img/iron-erp-dash-sales.webp', width: 1920, height: 940 }],
          title: { en: 'Sales at a glance', fr: "Les ventes en un coup d'œil" },
          body: {
            en: 'Delivered sales in kilograms for the chosen period, a month-by-month trend, the five clients who buy the most and the ten best-selling products. One client can be picked to see only their figures.',
            fr: 'Les ventes livrées en kilos sur la période choisie, leur évolution mois par mois, les cinq meilleurs clients et les dix produits les plus vendus. On peut choisir un client pour ne voir que ses chiffres.',
          },
          points: [
            { en: 'Delivered weight, returns excluded', fr: 'Poids livré, retours exclus' },
            { en: 'Monthly sales trend', fr: 'Évolution mensuelle des ventes' },
            { en: 'Top clients and top products', fr: 'Meilleurs clients et meilleurs produits' },
            { en: 'Filter by client', fr: 'Filtre par client' },
          ],
        },
        {
          images: [
            { src: '/img/iron-erp-dash-colors.webp', width: 1080, height: 828 },
            { src: '/img/iron-erp-dash-lots.webp', width: 1080, height: 1015 },
          ],
          title: { en: 'Colours that sell, lots in stock', fr: 'Les couleurs qui se vendent, les lots en stock' },
          body: {
            en: 'For the best-selling product, or any family picked from the list, the dashboard shows which colours sell most. Next to it, the inventory summary lists every lot of a family with its colours, rolls and weights.',
            fr: "Pour le produit le plus vendu, ou toute famille choisie dans la liste, le tableau de bord montre les couleurs qui se vendent le mieux. À côté, le résumé d'inventaire liste chaque lot d'une famille avec ses couleurs, ses rouleaux et ses poids.",
          },
          points: [
            { en: 'Winning colours per product family', fr: 'Couleurs gagnantes par famille de produits' },
            { en: 'Lots with their available colours', fr: 'Lots avec leurs couleurs disponibles' },
            { en: 'Lot, roll and weight totals', fr: 'Totaux de lots, rouleaux et poids' },
            { en: 'Search by lot number', fr: 'Recherche par numéro de lot' },
          ],
        },
        {
          images: [
            { src: '/img/iron-erp-dash-warehouses.webp', width: 1080, height: 704 },
            { src: '/img/iron-erp-dash-supply.webp', width: 1080, height: 632 },
          ],
          title: { en: 'Stock and supply chain', fr: "Stock et chaîne d'approvisionnement" },
          body: {
            en: 'Rolls available in each warehouse, filterable by product family; a click on a bar opens that inventory. Purchase orders and import containers are charted by status, so delays show up early.',
            fr: "Les rouleaux disponibles dans chaque entrepôt, filtrables par famille de produits ; un clic sur une barre ouvre cet inventaire. Bons de commande et conteneurs d'import sont représentés par statut : les retards se voient tôt.",
          },
          points: [
            { en: 'Rolls per warehouse', fr: 'Rouleaux par entrepôt' },
            { en: 'Click a bar to open the inventory', fr: "Un clic sur une barre ouvre l'inventaire" },
            { en: 'Purchase orders by status', fr: 'Bons de commande par statut' },
            { en: 'Import containers by status', fr: "Conteneurs d'import par statut" },
          ],
        },
        {
          images: [
            { src: '/img/iron-erp-dash-stats.webp', width: 1080, height: 607 },
            { src: '/img/iron-erp-dash-pending.webp', width: 1080, height: 473 },
          ],
          title: { en: 'Start of the day', fr: 'Le début de journée' },
          body: {
            en: 'Quick stats for today, this week, this month or any date range: orders created, kilograms in and out, incoming purchase orders and returns. Each card opens the matching filtered list, and pending actions show what still needs someone.',
            fr: "Des chiffres clés pour aujourd'hui, la semaine, le mois ou toute période : commandes créées, kilos entrés et sortis, commandes fournisseurs attendues et retours. Chaque carte ouvre la liste filtrée correspondante, et les actions en attente montrent ce qui attend encore quelqu'un.",
          },
          points: [
            { en: 'Today, week, month or custom dates', fr: "Aujourd'hui, semaine, mois ou dates libres" },
            { en: 'Each card opens its filtered list', fr: 'Chaque carte ouvre sa liste filtrée' },
            { en: 'Stock waiting for validation', fr: 'Stock en attente de validation' },
            { en: 'Orders not yet delivered', fr: 'Commandes pas encore livrées' },
          ],
        },
      ],
    },
    {
      id: 'operations',
      icon: 'web',
      title: { en: 'Trading operations', fr: 'Opérations de négoce' },
      summary: {
        en: 'From the supplier’s container to the client’s invoice.',
        fr: 'Du conteneur du fournisseur à la facture du client.',
      },
      features: [
        {
          images: [
            { src: '/img/iron-erp-imports.webp', width: 1080, height: 675 },
            { src: '/img/iron-erp-import.webp', width: 1080, height: 675 },
          ],
          title: { en: 'Purchasing and imports', fr: 'Achats et imports' },
          body: {
            en: 'Purchase orders go to suppliers abroad. Each import groups its orders and follows the container from planned to loaded to arrived, with its customs title, fees and shipping details.',
            fr: "Les bons de commande partent vers les fournisseurs étrangers. Chaque import regroupe ses commandes et suit le conteneur de prévu à chargé puis arrivé, avec son titre douanier, ses frais et ses informations d'expédition.",
          },
          points: [
            { en: 'Purchase orders per supplier', fr: 'Bons de commande par fournisseur' },
            { en: 'Container status, planned to warehouse', fr: "Statut du conteneur, de prévu à l'entrepôt" },
            { en: 'Import fees and TTN titles', fr: "Frais d'import et titres TTN" },
            { en: 'Received goods checked against orders', fr: 'Réceptions comparées aux commandes' },
          ],
        },
        {
          images: [
            { src: '/img/iron-erp-products.webp', width: 1080, height: 675 },
            { src: '/img/iron-erp-inventory.webp', width: 1080, height: 675 },
          ],
          title: { en: 'Products and rolls', fr: 'Produits et rouleaux' },
          body: {
            en: 'Products are grouped by family and colour. Every fabric roll gets a barcode, a lot number and its weights, so stock is counted roll by roll across all warehouses.',
            fr: 'Les produits sont classés par famille et par couleur. Chaque rouleau reçoit un code-barres, un numéro de lot et ses poids : le stock se compte rouleau par rouleau dans tous les entrepôts.',
          },
          points: [
            { en: 'Families, colours and price lists', fr: 'Familles, couleurs et listes de prix' },
            { en: 'A barcode on every roll', fr: 'Un code-barres sur chaque rouleau' },
            { en: 'Net and gross weight totals', fr: 'Totaux de poids net et brut' },
            { en: 'Stock in, out, transfers and returns', fr: 'Entrées, sorties, transferts et retours' },
          ],
        },
        {
          images: [
            { src: '/img/iron-erp-sales.webp', width: 1080, height: 675 },
            { src: '/img/iron-erp-sales-order.webp', width: 1080, height: 675 },
          ],
          title: { en: 'Sales and payments', fr: 'Ventes et paiements' },
          body: {
            en: 'Sales orders move from draft to delivery, with the warehouse operator and the delivery details on each one. Client payments, including cheques and bills of exchange, are tracked against what each client owes.',
            fr: 'Les commandes de vente passent du brouillon à la livraison, avec le magasinier et les informations de livraison sur chacune. Les paiements clients, chèques et traites compris, sont suivis face à ce que doit chaque client.',
          },
          points: [
            { en: 'Order status from draft to delivered', fr: 'Statut de la commande, du brouillon à la livraison' },
            { en: 'Sold items and payments per order', fr: 'Articles vendus et paiements par commande' },
            { en: 'Cheques and bills of exchange', fr: 'Chèques et traites' },
            { en: 'Client balances and transactions', fr: 'Soldes et transactions clients' },
          ],
        },
        {
          images: [
            { src: '/img/iron-erp-invoices.webp', width: 1080, height: 675 },
            { src: '/img/iron-erp-invoice.webp', width: 1080, height: 675 },
          ],
          title: { en: 'Invoices and fiscal stock', fr: 'Factures et stock fiscal' },
          body: {
            en: 'Invoices are issued per billing company, with VAT exemption when it applies. A separate fiscal stock has its own price lists, and each month is closed per company.',
            fr: 'Les factures sont émises par société de facturation, avec exonération de TVA si besoin. Un stock fiscal séparé a ses propres listes de prix, et chaque mois est clôturé par société.',
          },
          points: [
            { en: 'Draft and confirmed invoices', fr: 'Factures brouillon et confirmées' },
            { en: 'VAT exemption per invoice', fr: 'Exonération de TVA par facture' },
            { en: 'Fiscal stock and price lists', fr: 'Stock fiscal et listes de prix' },
            { en: 'Month closures', fr: 'Clôtures mensuelles' },
          ],
        },
      ],
    },
    {
      id: 'attendance',
      icon: 'device',
      title: { en: 'ZKTeco attendance', fr: 'Présence ZKTeco' },
      summary: {
        en: 'Badges at the gate in, worked hours out.',
        fr: "Des badges à l'entrée, des heures travaillées à la sortie.",
      },
      features: [
        {
          images: [
            { src: '/img/iron-erp-token-rotate.webp', width: 1080, height: 608 },
            { src: '/img/iron-erp-token-issued.webp', width: 1080, height: 608 },
          ],
          title: { en: 'A key for each clock', fr: 'Une clé par pointeuse' },
          body: {
            en: 'Each K40 clock has its own access token. An admin can issue, rotate or revoke it. The full token is shown only once, and after a rotation the old one keeps working for two hours so the agent can be updated without downtime.',
            fr: "Chaque pointeuse K40 a son propre jeton d'accès. Un admin peut l'émettre, le renouveler ou le révoquer. Le jeton complet n'est affiché qu'une fois, et après un renouvellement l'ancien reste valable deux heures pour mettre l'agent à jour sans coupure.",
          },
          points: [
            { en: 'One token per device', fr: 'Un jeton par appareil' },
            { en: 'Only a short prefix is shown later', fr: 'Seul un court préfixe reste visible' },
            { en: 'Rotate with a two-hour overlap', fr: 'Renouvellement avec deux heures de chevauchement' },
            { en: 'Every token change is logged', fr: 'Chaque changement de jeton est journalisé' },
          ],
        },
        {
          images: [
            { src: '/img/iron-erp-device-employees.webp', width: 1080, height: 781 },
            { src: '/img/iron-erp-punches.webp', width: 1080, height: 781 },
          ],
          title: { en: 'From the clock to the ERP', fr: 'De la pointeuse à l’ERP' },
          body: {
            en: 'The K40 Reader agent sends the clock’s users and punches to the ERP in batches. The ERP links each badge to an employee by their device user ID, skips duplicates and keeps unknown badges aside until someone links them. The API also has an enrolment queue for adding new hires to the clock, which the reader does not use yet.',
            fr: "L'agent K40 Reader envoie à l'ERP les utilisateurs et les pointages par lots. L'ERP relie chaque badge à un employé par son identifiant sur l'appareil, ignore les doublons et met de côté les badges inconnus jusqu'à ce qu'on les relie. L'API dispose aussi d'une file d'enrôlement pour ajouter les nouvelles recrues à la pointeuse, que le lecteur n'utilise pas encore.",
          },
          points: [
            { en: 'Batch uploads with a count for each outcome', fr: 'Envois par lots avec un compte par résultat' },
            { en: 'Badges matched by device user ID', fr: "Badges reliés par l'identifiant appareil" },
            { en: 'Unmapped punches kept, not lost', fr: 'Pointages non reliés conservés' },
            { en: 'Enrolment queue and agent heartbeat', fr: "File d'enrôlement et signal de vie de l'agent" },
          ],
        },
        {
          images: [{ src: '/img/iron-erp-daily.webp', width: 1280, height: 857 }],
          title: { en: 'Worked hours, every day', fr: 'Les heures travaillées, chaque jour' },
          body: {
            en: 'A background worker turns raw punches into one result per employee and day: first check-in, last check-out, exact and adjusted hours, extra time and a status. Totals for the selected department and period sit on top, and a daily close runs every morning.',
            fr: 'Un worker transforme les pointages bruts en un résultat par employé et par jour : première entrée, dernière sortie, heures exactes et ajustées, heures supplémentaires et un statut. Les totaux du département et de la période choisis sont en haut, et une clôture quotidienne passe chaque matin.',
          },
          points: [
            {
              en: 'Completed, in progress, incomplete, absent, rest',
              fr: 'Complet, en cours, incomplet, absent, repos',
            },
            { en: 'Double badges filtered out', fr: 'Doubles badges filtrés' },
            { en: 'Grace for late arrival and early leave', fr: 'Tolérance pour retard et départ anticipé' },
            { en: 'Export to a spreadsheet', fr: 'Export vers un tableur' },
          ],
        },
        {
          images: [{ src: '/img/iron-erp-schedule.webp', width: 1280, height: 737 }],
          title: { en: 'Shifts and rotations', fr: 'Équipes et rotations' },
          body: {
            en: 'Production works in shifts that rotate week by week, including a night shift across midnight. Offices and the warehouse have fixed hours with breaks, and any employee can get a personal schedule that overrides their department’s.',
            fr: 'La production travaille en équipes qui tournent chaque semaine, y compris une équipe de nuit à cheval sur minuit. Les bureaux et le magasin ont des horaires fixes avec pauses, et chaque employé peut avoir un planning personnel qui remplace celui de son département.',
          },
          points: [
            { en: 'Multi-week shift rotations', fr: 'Rotations sur plusieurs semaines' },
            { en: 'Night shifts across midnight', fr: 'Équipes de nuit à cheval sur minuit' },
            { en: 'Office and warehouse hours with breaks', fr: 'Horaires bureau et magasin avec pauses' },
            { en: 'Personal schedules for part-timers', fr: 'Plannings personnels pour le temps partiel' },
          ],
        },
        {
          images: [
            { src: '/img/iron-erp-day-review.webp', width: 1080, height: 608 },
            { src: '/img/iron-erp-employee-days.webp', width: 1080, height: 608 },
          ],
          title: { en: 'Fixing a day, with a trail', fr: 'Corriger une journée, avec une trace' },
          body: {
            en: 'When someone forgets to badge, a manager opens the day, corrects the check-in or check-out, or marks it absent, and the hours are recalculated. Manual punches carry a reason, and cancelled punches stay in the history.',
            fr: "Quand quelqu'un oublie de badger, un responsable ouvre la journée, corrige l'entrée ou la sortie, ou la marque absente, et les heures sont recalculées. Les pointages manuels portent un motif, et les pointages annulés restent dans l'historique.",
          },
          points: [
            { en: 'Day review with the planned shift', fr: 'Revue de journée avec l’équipe prévue' },
            { en: 'Manual punches need a reason', fr: 'Pointage manuel avec motif obligatoire' },
            { en: 'Cancelled punches kept for audit', fr: 'Pointages annulés conservés pour audit' },
            { en: 'Each employee’s days on their profile', fr: 'Les journées de chaque employé sur sa fiche' },
          ],
        },
      ],
    },
    {
      id: 'claude',
      icon: 'ai',
      title: { en: 'Claude, connected', fr: 'Claude, connecté' },
      summary: {
        en: 'An MCP server lets the owner ask the ERP questions in plain words.',
        fr: "Un serveur MCP permet au gérant d'interroger l'ERP en langage courant.",
      },
      features: [
        {
          images: [],
          title: { en: 'Ask, don’t search', fr: 'Demander plutôt que chercher' },
          body: {
            en: 'The ERP has its own MCP server, so it can be added to Claude as a connector. Questions that used to take several screens and filters now take one sentence, in English, French or Arabic.',
            fr: "L'ERP a son propre serveur MCP : on l'ajoute à Claude comme connecteur. Les questions qui demandaient plusieurs écrans et filtres tiennent désormais en une phrase, en français, en anglais ou en arabe.",
          },
          points: [
            { en: '“What did we sell this month?”', fr: '« Qu’avons-nous vendu ce mois-ci ? »' },
            { en: '“Which products are running low?”', fr: '« Quels produits sont presque épuisés ? »' },
            { en: '“Which containers arrive this week?”', fr: '« Quels conteneurs arrivent cette semaine ? »' },
            { en: '“Who still owes us money?”', fr: '« Qui nous doit encore de l’argent ? »' },
          ],
        },
        {
          images: [],
          title: { en: 'Safe by design', fr: 'Sûr par conception' },
          body: {
            en: 'Claude can only read. It signs in through OAuth, only an administrator account can connect, and answers carry only the fields a question needs.',
            fr: 'Claude ne peut que lire. Il se connecte via OAuth, seul un compte administrateur peut le relier, et les réponses ne contiennent que les champs utiles à la question.',
          },
          points: [
            { en: 'Read-only: nothing can be changed', fr: 'Lecture seule : rien ne peut être modifié' },
            { en: 'OAuth sign-in, administrators only', fr: 'Connexion OAuth, administrateurs uniquement' },
            { en: 'Trimmed answers, no extra data', fr: 'Réponses allégées, aucune donnée en trop' },
          ],
        },
        {
          images: [],
          title: { en: 'The same numbers as the dashboard', fr: 'Les mêmes chiffres que le tableau de bord' },
          body: {
            en: 'Sales, purchases, stock value and amounts owed come from the same code as the admin dashboard, so Claude and the screen never disagree. Reports are cached for a minute to keep answers fast.',
            fr: "Ventes, achats, valeur du stock et créances viennent du même code que le tableau de bord : Claude et l'écran donnent toujours les mêmes chiffres. Les rapports sont mis en cache une minute pour des réponses rapides.",
          },
          points: [
            { en: 'Reports shared with the admin dashboard', fr: 'Rapports partagés avec le tableau de bord' },
            { en: 'Daily briefing and pending actions', fr: 'Point du jour et actions en attente' },
            { en: 'Short, cached responses', fr: 'Réponses courtes et mises en cache' },
          ],
        },
        {
          images: [],
          title: { en: 'Why it matters', fr: 'Pourquoi c’est important' },
          body: {
            en: 'The people who run the business get answers without learning the admin panel or waiting for an export. A morning question gives the day’s picture: what came in, what went out, and what needs attention.',
            fr: "Ceux qui dirigent l'entreprise obtiennent des réponses sans apprendre l'administration ni attendre un export. Une question le matin donne la photo du jour : ce qui est entré, ce qui est sorti et ce qui demande de l'attention.",
          },
          points: [
            { en: 'Answers in seconds, not reports', fr: 'Des réponses en secondes, pas des rapports' },
            { en: 'No training needed', fr: 'Aucune formation nécessaire' },
            { en: 'Works in the user’s own language', fr: "Fonctionne dans la langue de l'utilisateur" },
          ],
        },
      ],
    },
  ],
};
