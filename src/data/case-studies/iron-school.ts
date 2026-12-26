import type { CaseStudy } from './types';

/**
 * Iron School case study. Facts come from the product's repositories (parent app, infra,
 * release notes) and its published screenshots; images live in public/img/iron-school-*.
 */
export const ironSchool: CaseStudy = {
  slug: 'iron-school',
  index: '02',
  title: 'Iron School',
  type: { en: 'School management platform', fr: 'Plateforme de gestion scolaire' },
  tagline: {
    en: 'Running a school from one place, with a web admin for staff and a mobile app for parents.',
    fr: "Gérer une école depuis un seul endroit : une administration web pour l'équipe, une application mobile pour les parents.",
  },
  intro: {
    en: 'Iron School is a **school management platform**. Staff run the school from a **web admin** (records, timetables, exams, discipline, fees, messages) while parents follow each child from a **mobile app** on **iOS and Android**.',
    fr: "Iron School est une **plateforme de gestion scolaire**. L'équipe gère l'école depuis une **administration web** (dossiers, emplois du temps, examens, discipline, frais, messages) et les parents suivent chaque enfant depuis une **application mobile** sur **iOS et Android**.",
  },
  links: {
    demo: 'https://iron-school.demo.moonify-tech.com/',
    site: 'https://iron-school.com',
    appStore: 'https://apps.apple.com/tn/app/iron-school/id6749793063',
    playStore: 'https://play.google.com/store/apps/details?id=com.ironschoolparentalmobileapp',
  },
  cover: { src: '/img/iron-school-cover.webp', width: 1920, height: 1320 },
  facts: [
    { label: { en: 'Role', fr: 'Rôle' }, value: { en: 'Full-stack developer', fr: 'Développeur full-stack' } },
    { label: { en: 'Team', fr: 'Équipe' }, value: { en: 'Product team', fr: 'Équipe produit' } },
    { label: { en: 'Platforms', fr: 'Plateformes' }, value: { en: 'Web · iOS · Android', fr: 'Web · iOS · Android' } },
    { label: { en: 'Status', fr: 'Statut' }, value: { en: 'In production', fr: 'En production' } },
  ],
  overview: {
    title: { en: 'Overview', fr: 'Aperçu' },
    body: [
      {
        en: 'A school deals with the same things every day: who is in which class, what is on the timetable, how exams went, who was late, which fees are still due, and what parents need to know. Iron School puts all of it in **one platform**.',
        fr: "Une école gère chaque jour les mêmes choses : qui est dans quelle classe, l'emploi du temps, les résultats d'examens, les retards, les frais encore dus et ce que les parents doivent savoir. Iron School réunit tout cela dans **une seule plateforme**.",
      },
      {
        en: 'The web admin and the parent app share **one NestJS API** and a **PostgreSQL** database. Each school is deployed as **its own tenant**, and the app takes on the **school’s colours**.',
        fr: "L'administration web et l'application parents partagent **une API NestJS** et une base **PostgreSQL**. Chaque école est déployée comme **un tenant distinct**, et l'application adopte **les couleurs de l'école**.",
      },
      {
        en: 'I worked on it as a **full-stack developer** in the team, across the API, the admin panel and the parent app.',
        fr: "J'y ai travaillé comme **développeur full-stack** au sein de l'équipe, sur l'API, l'administration et l'application parents.",
      },
    ],
  },
  numbers: [
    {
      value: '3',
      label: { en: 'apps on one API: web admin, iOS, Android', fr: 'applications sur une API : web, iOS, Android' },
    },
    { value: '18', label: { en: 'feature modules in the parent app', fr: "modules fonctionnels dans l'app parents" } },
    { value: '3', label: { en: 'languages: French, English, Arabic', fr: 'langues : français, anglais, arabe' } },
    {
      value: 'v1.0.35',
      label: { en: 'live on the App Store and Google Play', fr: "en ligne sur l'App Store et Google Play" },
    },
  ],
  platform: {
    title: { en: 'How it fits together', fr: "Comment l'ensemble s'articule" },
    summary: {
      en: 'Four pieces, one data model.',
      fr: 'Quatre briques, un seul modèle de données.',
    },
    parts: [
      {
        icon: 'web',
        name: { en: 'Web admin', fr: 'Administration web' },
        body: {
          en: 'Where staff work: records, planning, discipline, fees, analytics and user roles. Responsive, and installable on a phone.',
          fr: "L'outil de l'équipe : dossiers, planification, discipline, frais, analyses et rôles. Responsive et installable sur téléphone.",
        },
        stack: ['React', 'TypeScript'],
      },
      {
        icon: 'api',
        name: { en: 'API', fr: 'API' },
        body: {
          en: 'One NestJS API for the admin and the app, with a dedicated parental-platform module for the mobile app.',
          fr: "Une API NestJS pour l'administration et l'application, avec un module parental-platform dédié au mobile.",
        },
        stack: ['NestJS', 'Node.js', 'Prisma', 'PostgreSQL', 'Redis'],
      },
      {
        icon: 'mobile',
        name: { en: 'Parent app', fr: 'Application parents' },
        body: {
          en: 'A React Native app for iOS and Android with push notifications, three languages and clear offline and maintenance states.',
          fr: 'Une application React Native pour iOS et Android avec notifications push, trois langues et des états hors ligne et maintenance clairs.',
        },
        stack: ['React Native', 'TanStack Query', 'Zustand', 'Firebase Messaging', 'i18next'],
      },
      {
        icon: 'infra',
        name: { en: 'Infrastructure', fr: 'Infrastructure' },
        body: {
          en: 'Docker images built by GitHub Actions and redeployed through Coolify on VPS servers, one tenant per school.',
          fr: 'Images Docker construites par GitHub Actions et redéployées via Coolify sur des VPS, un tenant par école.',
        },
        stack: ['Docker', 'GitHub Actions', 'Coolify', 'Nginx'],
      },
    ],
  },
  chapters: [
    {
      id: 'admin',
      icon: 'web',
      title: { en: 'Web administration', fr: 'Administration web' },
      summary: {
        en: 'Everything the school office handles, from enrolment to fees.',
        fr: "Tout ce que gère l'administration de l'école, de l'inscription aux frais.",
      },
      features: [
        {
          images: [{ src: '/img/iron-school-admin-students.webp', width: 1280, height: 710 }],
          title: { en: 'Students and classes', fr: 'Élèves et classes' },
          body: {
            en: 'Each student has a full record linked to their parents and class. Each class has its own page with its students, subjects and weekly timetable.',
            fr: 'Chaque élève a un dossier complet relié à ses parents et à sa classe. Chaque classe a sa page avec ses élèves, ses matières et son emploi du temps.',
          },
          points: [
            { en: 'Student profiles with parents and class', fr: 'Fiches élèves avec parents et classe' },
            { en: 'Class pages with subjects and timetable', fr: 'Pages de classe avec matières et emploi du temps' },
            { en: 'Search, filters, import and export', fr: 'Recherche, filtres, import et export' },
            { en: 'Enrolment campaigns and submissions', fr: "Campagnes et demandes d'inscription" },
          ],
        },
        {
          images: [
            { src: '/img/iron-school-admin-results.webp', width: 1280, height: 710 },
            { src: '/img/iron-school-exams.webp', width: 860, height: 458 },
          ],
          title: { en: 'Exams and results', fr: 'Examens et résultats' },
          body: {
            en: 'Exams are planned per term, level and class. Marks are entered by type (oral, test, final) and averaged with each subject’s coefficient.',
            fr: 'Les examens sont planifiés par trimestre, niveau et classe. Les notes sont saisies par type (oral, contrôle, final) et moyennées avec le coefficient de chaque matière.',
          },
          points: [
            { en: 'Exam planning with blocked weeks', fr: 'Planification avec semaines bloquées' },
            { en: 'Results per student and exam type', fr: "Résultats par élève et type d'examen" },
            { en: 'Coefficients per subject and level', fr: 'Coefficients par matière et niveau' },
            { en: 'Planning progress per level and class', fr: 'Avancement par niveau et par classe' },
          ],
        },
        {
          images: [{ src: '/img/iron-school-admin-analytics.webp', width: 1280, height: 710 }],
          title: { en: 'Discipline and analytics', fr: 'Discipline et analyses' },
          body: {
            en: 'Warnings, supervised study, parent summons, suspensions and attendance incidents are recorded in one place and charted over time. The analytics studio turns any of it into a report.',
            fr: "Avertissements, études surveillées, convocations, suspensions et incidents de présence sont enregistrés au même endroit et suivis dans le temps. Le studio d'analyses en fait un rapport.",
          },
          points: [
            { en: 'Full discipline workflow', fr: 'Suivi complet de la discipline' },
            { en: 'Incidents charted by week', fr: 'Incidents représentés par semaine' },
            {
              en: 'Reports from any data source, with filters',
              fr: "Rapports sur n'importe quelle source, avec filtres",
            },
            { en: 'Saved report templates and export', fr: 'Modèles de rapport enregistrés et export' },
          ],
        },
        {
          images: [{ src: '/img/iron-school-admin-communication.webp', width: 1280, height: 710 }],
          title: { en: 'Communication with families', fr: 'Communication avec les familles' },
          body: {
            en: 'Parents request meetings and the school approves them. Notifications go to everyone, to a role, to chosen classes or to chosen people, and teachers leave remarks on each student.',
            fr: "Les parents demandent des rendez-vous que l'école valide. Les notifications ciblent tout le monde, un rôle, des classes ou des personnes choisies, et les enseignants laissent des remarques sur chaque élève.",
          },
          points: [
            { en: 'Meeting requests with status', fr: 'Demandes de rendez-vous avec statut' },
            { en: 'Targeted notifications', fr: 'Notifications ciblées' },
            { en: 'Student remarks and homework', fr: 'Remarques et travail à la maison' },
            { en: 'Suggestions from parents', fr: 'Suggestions des parents' },
          ],
        },
        {
          images: [
            { src: '/img/iron-school-timetables.webp', width: 860, height: 458 },
            { src: '/img/iron-school-payments.webp', width: 860, height: 458 },
          ],
          title: { en: 'Timetables and fees', fr: 'Emplois du temps et frais' },
          body: {
            en: 'Weekly timetables by class, teacher and room. Fees are tracked per student, including instalments, so the office can see at a glance what is paid, partly paid or due.',
            fr: "Emplois du temps hebdomadaires par classe, enseignant et salle. Les frais sont suivis par élève, y compris les échéances, pour voir d'un coup d'œil ce qui est payé, partiellement payé ou dû.",
          },
          points: [
            { en: 'Timetables by class, teacher and room', fr: 'Emplois du temps par classe, enseignant et salle' },
            { en: 'Monthly, term and annual fees', fr: 'Frais mensuels, trimestriels et annuels' },
            { en: 'Instalments and payment status', fr: 'Échéances et statut de paiement' },
            { en: 'Filters for today, this week, this month', fr: "Filtres aujourd'hui, cette semaine, ce mois" },
          ],
        },
        {
          images: [{ src: '/img/iron-school-admin-users.webp', width: 1280, height: 710 }],
          title: { en: 'Users and roles', fr: 'Utilisateurs et rôles' },
          body: {
            en: 'Administrators, teachers and parents each get the access their role needs. Every record shows who created and last changed it.',
            fr: "Administrateurs, enseignants et parents ont chacun l'accès dont leur rôle a besoin. Chaque fiche indique qui l'a créée et modifiée en dernier.",
          },
          points: [
            { en: 'Role-based access', fr: 'Accès selon le rôle' },
            { en: 'Password reset by an admin', fr: 'Réinitialisation du mot de passe par un admin' },
            { en: 'Created and updated by, on every record', fr: 'Créé et modifié par, sur chaque fiche' },
            { en: 'Last sign-in per user', fr: 'Dernière connexion par utilisateur' },
          ],
        },
        {
          images: [{ src: '/img/iron-school-admin-mobile.webp', width: 968, height: 638 }],
          title: { en: 'The admin on a phone', fr: "L'administration sur téléphone" },
          body: {
            en: 'The admin panel is responsive and can be installed like an app, so staff can check today’s activity or add a remark between classes.',
            fr: "L'administration est responsive et s'installe comme une application : l'équipe peut consulter l'activité du jour ou ajouter une remarque entre deux cours.",
          },
          points: [
            { en: 'Installable web app', fr: 'Application web installable' },
            { en: 'Today’s activity at a glance', fr: "L'activité du jour en un coup d'œil" },
            { en: 'Same forms as on desktop', fr: 'Les mêmes formulaires que sur ordinateur' },
          ],
        },
      ],
    },
    {
      id: 'mobile',
      icon: 'mobile',
      title: { en: 'Parent mobile app', fr: 'Application mobile parents' },
      summary: {
        en: 'Parents follow each child’s school life from their phone, in the school’s own colours.',
        fr: "Les parents suivent la scolarité de chaque enfant depuis leur téléphone, aux couleurs de l'école.",
      },
      strip: [
        { src: '/img/iron-school-app-signin.webp', label: { en: 'Sign-in', fr: 'Connexion' } },
        { src: '/img/iron-school-app-home.webp', label: { en: 'Home', fr: 'Accueil' } },
        { src: '/img/iron-school-app-calendar.webp', label: { en: 'Calendar', fr: 'Calendrier' } },
        { src: '/img/iron-school-app-attendance.webp', label: { en: 'Attendance', fr: 'Présences' } },
        { src: '/img/iron-school-app-children.webp', label: { en: 'Multi-child', fr: 'Multi-enfants' } },
      ],
      features: [
        {
          images: [{ src: '/img/iron-school-mobile-notifications.webp', width: 1001, height: 701 }],
          title: { en: 'Push notifications', fr: 'Notifications push' },
          body: {
            en: 'Events, new marks and attendance updates arrive as push notifications, and each one opens the matching screen.',
            fr: "Événements, nouvelles notes et présences arrivent en notifications push, et chacune ouvre l'écran correspondant.",
          },
          points: [],
        },
        {
          images: [{ src: '/img/iron-school-mobile-grades.webp', width: 1001, height: 701 }],
          title: { en: 'Exams, grades and homework', fr: 'Examens, notes et devoirs' },
          body: {
            en: 'Upcoming and past exams, the average for every subject by mark type, and each homework with its due date and references.',
            fr: 'Examens à venir et passés, la moyenne de chaque matière par type de note, et chaque devoir avec sa date limite et ses références.',
          },
          points: [],
        },
        {
          images: [{ src: '/img/iron-school-mobile-attendance.webp', width: 1003, height: 701 }],
          title: { en: 'Attendance', fr: 'Présences' },
          body: {
            en: 'Absences, lateness, exclusions and excused absences per term, with a weekly summary on the home screen.',
            fr: "Absences, retards, exclusions et absences excusées par trimestre, avec un résumé hebdomadaire sur l'accueil.",
          },
          points: [],
        },
        {
          images: [{ src: '/img/iron-school-mobile-parent-plus.webp', width: 1001, height: 701 }],
          title: { en: 'Remarks and meetings', fr: 'Remarques et rendez-vous' },
          body: {
            en: 'Teachers’ remarks by subject, and meeting requests with the school, each with its status.',
            fr: 'Les remarques des enseignants par matière, et les demandes de rendez-vous avec leur statut.',
          },
          points: [],
        },
        {
          images: [{ src: '/img/iron-school-mobile-calendar.webp', width: 1001, height: 701 }],
          title: { en: 'Calendar in the school’s colours', fr: "Calendrier aux couleurs de l'école" },
          body: {
            en: 'The day’s classes and homework, the calendar and the holidays, themed with each school’s brand colour.',
            fr: 'Les cours et devoirs du jour, le calendrier et les vacances, aux couleurs de chaque école.',
          },
          points: [],
        },
      ],
    },
  ],
  releases: {
    title: { en: 'Shipped in small steps', fr: 'Livré par petites étapes' },
    summary: {
      en: 'Recent parent-app releases, from the store notes.',
      fr: "Les dernières versions de l'application, d'après les notes des stores.",
    },
    items: [
      {
        version: '1.0.35',
        notes: [
          {
            en: 'Payments in instalments show what is paid, what is left and the next due date',
            fr: 'Les paiements échelonnés affichent le payé, le reste et la prochaine échéance',
          },
          { en: 'Overdue payments are marked in red', fr: 'Les paiements en retard sont signalés en rouge' },
        ],
      },
      {
        version: '1.0.33',
        notes: [
          {
            en: 'Discipline adds summons, suspensions and exclusions',
            fr: 'La discipline ajoute convocations, suspensions et exclusions',
          },
          {
            en: 'Make-up sessions are labelled in the timetable and attendance',
            fr: 'Les séances de rattrapage sont signalées dans l’emploi du temps et les présences',
          },
        ],
      },
      {
        version: '1.0.32',
        notes: [
          {
            en: 'New Discipline screen with warnings and supervised study',
            fr: 'Nouvel écran Discipline avec avertissements et études surveillées',
          },
          {
            en: 'Discipline notifications open the matching section',
            fr: 'Les notifications de discipline ouvrent la bonne section',
          },
        ],
      },
      {
        version: '1.0.31',
        notes: [
          {
            en: 'Separate Today and Tomorrow views for classes, homework and exams',
            fr: 'Vues Aujourd’hui et Demain pour les cours, devoirs et examens',
          },
          { en: 'Meeting requests appear on the calendar', fr: 'Les rendez-vous apparaissent dans le calendrier' },
        ],
      },
      {
        version: '1.0.30',
        notes: [
          {
            en: 'The school can create meeting requests, not only parents',
            fr: "L'école peut créer des rendez-vous, pas seulement les parents",
          },
          { en: 'Entry passes are tracked in the app', fr: "Les billets d'entrée sont suivis dans l'application" },
        ],
      },
      {
        version: '1.0.27',
        notes: [
          {
            en: 'View, zoom and download images from notifications',
            fr: 'Consulter, zoomer et télécharger les images des notifications',
          },
          {
            en: 'Refresh and Contact Us keep working when the server is down',
            fr: 'Actualiser et Contactez-nous fonctionnent même si le serveur est indisponible',
          },
        ],
      },
    ],
  },
};
