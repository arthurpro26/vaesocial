import type { FaqItem } from "@/components/FaqAccordion";
import type { DiplomeSigle, DiplomeSlug } from "@/lib/site-data";

// Contenu spécifique à chaque page diplôme dédiée (/dees, /deaes, /deeje,
// /deme), utilisé pour le Google Ads (mot-clé → annonce → landing page
// cohérents). Toutes les données factuelles (niveau RNCP, débouchés,
// référentiel) ont été vérifiées par recherche début août 2026 — voir mémoire
// projet. Les codes RNCP exacts ne sont volontairement pas affichés : les
// sources trouvées se contredisaient selon la date de consultation
// (renouvellements/réformes en cours), alors que le niveau lui-même était
// corroboré de façon constante par toutes les sources.

export type DiplomeData = {
  slug: DiplomeSlug;
  sigle: DiplomeSigle;
  nomComplet: string;
  niveau: string;
  metaTitle: string;
  metaDescription: string;
  heroSuffixe: string; // ex. "au DEES" — inséré après "éligible" dans le H1
  heroIntro: string;
  heroParagraphe: string;
  publicIntro: string;
  publicConcerne: { titre: string; texte: string }[];
  // Une liste de mots-repères par carte de `publicConcerne` (même ordre), affichés en pastilles.
  // Ils sont tous tirés des textes de la carte : n'ajouter aucun mot qui n'y figure pas.
  publicChips: string[][];
  debouchesIntro: string;
  debouches: { icon: string; texte: string }[];
  debouchesConclusion: string;
  // Photo d'illustration du métier, affichée dans « Où exercer » (jamais en haut de page, jamais
  // près des témoignages ni de l'équipe). `base` = chemin sans la taille : il faut les fichiers
  // `${base}-640.webp` et `${base}-1000.webp` dans public/. Absente = section inchangée.
  photoMetier?: { base: string; alt: string; credit?: string }; // credit = photographe Unsplash (13/12/2026)
  noteReferentiel?: string;
  // Section « blocs de compétences » (page diplôme). Intitulés recopiés du texte
  // officiel ; `piste` = situation professionnelle à repérer pour illustrer le bloc
  // dans un dossier de VAE (conseil de méthode, pas une citation du texte).
  referentiel?: {
    titre: string;
    intro: string;
    blocs: { intitule: string; piste: string; exemples?: string }[];
    // Phrase de conclusion sous les blocs (facultative) : relie le référentiel à la visio.
    conclusion?: string;
    sourceLabel: string;
    sourceUrl: string;
    guide?: { slug: string; label: string };
  };
  // Vrai quand le diplôme relève d'un nouveau référentiel entré en vigueur à la rentrée
  // de septembre 2026 (arrêtés du 6 octobre 2025 : DEES, DEEJE, DEASS, DEETS). Affiche
  // la pastille « Nouveau référentiel · septembre 2026 » en haut de page. NE PAS l'activer
  // pour DEME, DEAES, DEAP, CAFERUIS (non concernés) ni pour le DECESF (septembre 2027).
  nouveauReferentiel?: boolean;
  // Section « La VAE … en pratique » (17/11/2026, lot 1 SEO) : les étapes propres au
  // diplôme, avec des faits sourcés (pas de promesse). Absente = section non affichée.
  enPratique?: {
    titre: string;
    etapes: { titre: string; texte: string; lien?: { href: string; label: string } }[];
    agentsPublics?: string;
    sources: { label: string; url: string }[];
  };
  faq: FaqItem[];
  ctaTitre: string;
  // Thème couleur de la page. Absent = teal de marque (toutes les pages
  // historiques). "rose" applique la classe `.theme-rose` définie dans
  // app/globals.css, qui repeint la page entière en redéfinissant les
  // variables CSS de la palette — aucun composant n'est dupliqué.
  theme?: "rose";
  // Pages métier (23/11/2026) : une page qui vise un diplôme existant par le nom d'un
  // métier (ex. /vae-aesh → DEAES). `path` = adresse de la page (canonique, fil d'Ariane,
  // balisage) ; `h1.metier` remplace le nom du diplôme dans le titre (« VAE AESH : … »).
  // Absents = page diplôme classique, rien ne change.
  path?: string;
  h1?: { metier: string };
  // Vrai = la section Financement s'ouvre sur le volet « Fonction publique » (page /vae-aesh).
  financementPublic?: boolean;
};

export const DIPLOMES_DATA: Record<DiplomeSlug, DiplomeData> = {
  dees: {
    slug: "dees",
    sigle: "DEES",
    nomComplet: "Diplôme d'État d'Éducateur Spécialisé",
    niveau: "Niveau 6 (Bac+3)",
    metaTitle: "VAE éducateur spécialisé (DEES) : accompagnement | VAESocial",
    metaDescription:
      "VAE éducateur spécialisé : obtenez le DEES grâce à votre expérience en MECS, IME ou ITEP. Conditions, livrets, jury, prix. Visio gratuite avant inscription.",
    heroSuffixe: "au DEES",
    heroIntro:
      "Moniteur-éducateur, AES ou faisant fonction en MECS, IME, ITEP, foyer ou protection de l'enfance : en 4 questions, vous savez si votre parcours est recevable, et ce qu'il faut pour aller jusqu'au jury.",
    heroParagraphe:
      "Le DEES est un diplôme d'État de niveau 6 (Bac+3) qui atteste de la capacité à concevoir et conduire un accompagnement éducatif auprès de publics en difficulté sociale, familiale ou en situation de handicap. Par la VAE, votre pratique de terrain — en MECS, IME, ITEP, ESAT, foyer ou protection de l'enfance — peut suffire à le valider, sans reprendre une formation complète.",
    publicIntro:
      "Vous exercez déjà, à un titre ou un autre, des missions d'accompagnement éducatif ? Votre expérience peut être recevable pour une VAE DEES.",
    publicConcerne: [
      {
        titre: "Vous êtes moniteur-éducateur ou AES",
        texte:
          "Votre pratique quotidienne d'accompagnement recouvre une bonne partie du référentiel du DEES, un diplôme de niveau supérieur.",
      },
      {
        titre: "Vous travaillez en protection de l'enfance",
        texte:
          "MECS, service d'AEMO, foyer de l'enfance... votre expérience de terrain peut être directement valorisée dans le dossier.",
      },
      {
        titre: "Vous exercez sans le diplôme requis",
        texte:
          "En IME, ITEP, ESAT ou foyer pour adultes handicapés, sans DEES, votre pratique professionnelle reste votre meilleur argument pour l'obtenir.",
      },
    ],
    publicChips: [["Moniteur-éducateur", "AES"], ["MECS", "AEMO", "Foyer de l'enfance"], ["IME", "ITEP", "ESAT", "Foyer"]],
    debouchesIntro:
      "Le DEES ouvre principalement des postes dans le secteur privé associatif, majoritaire parmi les employeurs — et des parcours très variés selon le public que vous choisissez d'accompagner :",
    debouches: [
      {
        icon: "🛡️",
        texte:
          "Protection de l'enfance : MECS, services d'AEMO, foyers de l'enfance — accompagner des enfants et adolescents dans la durée, avec un vrai impact sur leur trajectoire.",
      },
      {
        icon: "🤲",
        texte:
          "Handicap : IME, ITEP, ESAT, foyers d'hébergement — un métier de terrain, au contact direct des personnes accompagnées, chaque jour différent.",
      },
      {
        icon: "🏘️",
        texte:
          "Insertion sociale : CHRS, structures pour adultes en difficulté — un rôle de repère dans des parcours de vie parfois chaotiques.",
      },
      {
        icon: "🏛️",
        texte:
          "Fonction publique territoriale et hospitalière — des postes plus rares mais stables, avec de vraies perspectives d'évolution vers l'encadrement.",
      },
    ],
    debouchesConclusion:
      "🌟 Un diplôme, des dizaines de terrains d'action possibles : le DEES ouvre autant de portes qu'il y a de publics à accompagner.",
    nouveauReferentiel: true,
    // 23/11/2026 : photo d'illustration générée par IA (Canva), demande d'Arthur.
    photoMetier: { base: "/photos/vae-dees-photo", alt: "Une professionnelle en échange avec des jeunes", credit: "Alexis Brown" },
    referentiel: {
      titre: "Votre expérience couvre‑t‑elle les quatre blocs du DEES ?",
      intro:
        "Le nouveau référentiel du DEES (arrêté du 6 octobre 2025) compte quatre blocs de compétences. Les jurys de VAE l'appliquent à partir de septembre 2027 ; avant, ils évaluent encore sur l'ancien référentiel. Pour chaque bloc, voici l'intitulé officiel, le type de situation de votre parcours qui le prouve, et des exemples concrets. Vous n'avez pas besoin de tout cocher aujourd'hui : c'est ce qu'on regarde ensemble pendant la visio.",
      conclusion:
        "Vous vous reconnaissez dans deux ou trois blocs, pas dans les quatre ? C'est fréquent. Pendant la visio, votre accompagnatrice reprend votre expérience bloc par bloc, vous dit si elle suffit pour le DEES, et ce qu'il faudrait compléter le cas échéant.",
      blocs: [
        {
          intitule:
            "Concevoir et conduire un accompagnement éducatif spécialisé dans une visée préventive et inclusive",
          piste:
            "Une situation où vous avez conçu et conduit un accompagnement, pas seulement appliqué un projet existant.",
          exemples:
            "Un projet personnalisé que vous avez construit, mené et réajusté avec un jeune ou un adulte (MECS, IME, foyer) ; un atelier ou une activité que vous avez créé à partir d'un besoin repéré.",
        },
        {
          intitule:
            "Favoriser et soutenir l'autodétermination des individus et des collectifs dans un but d'émancipation",
          piste:
            "Une situation où la personne accompagnée a participé aux décisions qui la concernent.",
          exemples:
            "Un choix d'orientation, de logement ou d'activité préparé avec la personne puis défendu en réunion ; un conseil de la vie sociale ou un groupe de parole que vous avez animé.",
        },
        {
          intitule:
            "S'inscrire dans une dynamique partenariale et territoriale en lien avec la mise en œuvre des politiques de cohésion sociale",
          piste:
            "Une situation de travail avec des partenaires extérieurs à votre équipe : famille, école, santé, collectivité.",
          exemples:
            "Une synthèse avec l'école, l'ASE, le CMP ou la famille ; un partenariat avec une association, une mission locale ou une collectivité que vous avez mis en place ou fait vivre.",
        },
        {
          intitule: "S'inscrire dans un contexte professionnel du travail social",
          piste:
            "Une situation qui montre votre place dans l'institution et le recul que vous prenez sur votre pratique.",
          exemples:
            "Votre rôle dans le projet d'établissement ou de service ; l'accueil et le suivi d'un stagiaire ; un écrit professionnel (rapport, note de situation) ; une analyse de pratique dont vous avez tiré des changements concrets.",
        },
      ],
      sourceLabel: "Arrêté du 6 octobre 2025, annexe I (Légifrance)",
      sourceUrl: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052384644",
      guide: {
        slug: "reforme-dees-2026-vae",
        label: "Réforme du DEES : ce qui change pour votre VAE",
      },
    },
    enPratique: {
      titre: "La VAE DEES en pratique",
      etapes: [
        {
          titre: "Qui peut se lancer",
          texte:
            "Il n'y a plus de durée minimale d'expérience. Ce qui compte, c'est le lien direct entre ce que vous faites et le métier : accompagner au quotidien des enfants, des jeunes ou des adultes. L'expérience peut être salariée, bénévole ou d'aidant.",
        },
        {
          titre: "Livret 1 : la recevabilité",
          texte:
            "Vous décrivez vos expériences, et le certificateur vérifie qu'elles correspondent au métier. Il ne juge pas encore vos compétences. Pour le DEES, le certificateur est le rectorat.",
          lien: { href: "/blog/recevabilite-vae-guide-complet", label: "Ce que vérifie la recevabilité" },
        },
        {
          titre: "Livret 2 : votre dossier",
          texte:
            "Vous racontez, à la première personne, des situations réelles de votre travail, choisies pour couvrir les blocs du diplôme. France VAE compte en moyenne 4 à 6 mois de rédaction, à raison de 2 à 4 heures par semaine.",
          lien: { href: "/blog/livret-2-vae-guide-complet", label: "Remplir le livret 2" },
        },
        {
          titre: "Le jury",
          texte:
            "Un formateur et un professionnel du secteur lisent votre dossier, puis vous reçoivent en entretien. Ils peuvent valider tout le diplôme, une partie des blocs, ou refuser. Les jurys réunis avant septembre 2027 évaluent sur l'ancien référentiel.",
          lien: { href: "/blog/jury-vae-entretien-deroule-frais", label: "Comment se passe le jury" },
        },
      ],
      agentsPublics:
        "Vous êtes agent public (hôpital, collectivité, État) ? C'est le même diplôme, mais la démarche passe par le service RH de votre employeur : France VAE n'est pas encore ouvert aux agents publics. Le financement dépend aussi de votre employeur. On regarde votre cas pendant la visio.",
      sources: [
        { label: "Service-Public.fr, fiche VAE", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2401" },
        { label: "France VAE, rédiger son dossier", url: "https://vae.gouv.fr/savoir-plus/articles/rediger-dossier-validation/" },
        { label: "Ministère des Solidarités, la VAE", url: "https://solidarites.gouv.fr/VAE" },
        {
          label: "Instruction du 16 mars 2026",
          url: "https://bulletins-officiels.social.gouv.fr/sites/textes-officiels/files/2026-04/TRSA2600137J.pdf",
        },
      ],
    },
    faq: [
      {
        question: "Quel est le niveau du DEES obtenu par VAE ?",
        reponse:
          "Le DEES obtenu par VAE est strictement identique à celui obtenu en formation initiale : même diplôme d'État de niveau 6 (Bac+3), mêmes droits, aucune mention de la voie d'obtention sur le diplôme.",
      },
      {
        question: "Quelle expérience faut-il pour viser le DEES en VAE ?",
        reponse:
          "Aucune durée minimale n'est exigée : il n'est plus nécessaire de justifier d'un an d'expérience. Votre expérience, salariée, bénévole ou d'aidant, doit avoir un rapport direct avec le métier d'éducateur spécialisé. Si vous n'avez jamais accompagné de personnes au quotidien, la VAE n'est pas la bonne voie.",
      },
      {
        question: "Quels métiers peut-on exercer après un DEES ?",
        reponse:
          "Le DEES permet d'exercer en protection de l'enfance (MECS, AEMO), dans le champ du handicap (IME, ITEP, ESAT), ou auprès d'adultes en difficulté sociale (CHRS). Le secteur privé associatif concentre la majorité des postes.",
      },
      {
        question: "La VAE DEES est-elle plus rapide qu'une formation classique ?",
        reponse:
          "Oui : comptez en moyenne 6 à 8 mois pour un parcours VAE, contre 3 ans pour la formation initiale, puisque vous ne suivez pas les enseignements déjà couverts par votre expérience — vous rédigez et présentez un dossier devant un jury.",
      },
      {
        question: "Le référentiel du DEES change-t-il en 2026 ?",
        reponse:
          "Oui. Le nouveau référentiel (arrêté du 6 octobre 2025) s'applique depuis le 1er septembre 2026. Mais pour la VAE, les jurys réunis jusqu'en août 2027 évaluent encore sur l'ancien référentiel ; les premiers jurys sur le nouveau ont lieu à partir de septembre 2027 (instruction du 16 mars 2026). C'est donc la date de votre jury qui compte. On la regarde avec vous pendant la visio.",
      },
      {
        question: "Combien coûte une VAE DEES ?",
        reponse:
          "Notre accompagnement coûte entre 1 800 et 3 500 €, selon le nombre d'heures nécessaires (10 à 35 h). Il est finançable par le CPF et par les autres dispositifs présentés plus haut. Le montant exact vous est donné dans un devis, avant tout engagement.",
      },
    ],
    ctaTitre: "Prêt·e à savoir si vous êtes éligible au DEES ?",
  },

  deaes: {
    slug: "deaes",
    sigle: "DEAES",
    nomComplet: "Diplôme d'État d'Accompagnant Éducatif et Social",
    niveau: "Niveau 3 (CAP/BEP)",
    metaTitle: "VAE DEAES : Accompagnant Éducatif et Social | VAESocial",
    metaDescription:
      "Obtenez le DEAES par la VAE grâce à votre expérience d'accompagnement à domicile ou en structure. Diagnostic d'éligibilité gratuit en 4 questions.",
    heroSuffixe: "au DEAES",
    heroIntro:
      "Aide à domicile, en EHPAD, en foyer de vie ou auprès de personnes en situation de handicap : en 4 questions, vous savez si votre parcours est recevable, et ce qu'il faut pour aller jusqu'au jury.",
    heroParagraphe:
      "Le DEAES est un diplôme d'État de niveau 3 qui atteste de la capacité à accompagner au quotidien des personnes en perte d'autonomie, en situation de handicap ou âgées, à domicile ou en structure. Par la VAE, votre expérience d'aide à domicile, en EHPAD ou auprès d'enfants en situation de handicap peut suffire à le valider, sans reprendre une formation complète.",
    publicIntro:
      "Vous accompagnez déjà des personnes fragiles au quotidien ? Votre expérience peut être recevable pour une VAE DEAES.",
    publicConcerne: [
      {
        titre: "Vous intervenez à domicile",
        texte:
          "Auxiliaire de vie, aide à domicile via un SAAD... votre pratique de l'accompagnement quotidien correspond directement au référentiel du DEAES.",
      },
      {
        titre: "Vous travaillez en EHPAD ou en structure",
        texte:
          "Agent, aide médico-psychologique, aide-soignant·e sans diplôme spécifique : votre expérience de terrain peut être valorisée dans le dossier.",
      },
      {
        titre: "Vous êtes AESH ou accompagnez des enfants handicapés",
        texte:
          "L'accompagnement d'enfants en situation de handicap à l'école ou en structure spécialisée entre dans le champ du DEAES.",
      },
    ],
    publicChips: [["Auxiliaire de vie", "Aide à domicile", "SAAD"], ["EHPAD", "AMP", "Aide-soignant·e"], ["AESH", "Handicap"]],
    debouchesIntro:
      "Le DEAES ouvre des postes très variés, à domicile comme en établissement — de quoi trouver le cadre qui vous correspond :",
    debouches: [
      {
        icon: "🏠",
        texte:
          "Aide à domicile : SAAD — accompagner au quotidien, chez elles, des personnes qui ont besoin de vous pour rester autonomes.",
      },
      {
        icon: "🌇",
        texte:
          "EHPAD et établissements pour personnes âgées — un métier de lien humain, où chaque petit geste compte vraiment.",
      },
      {
        icon: "🧩",
        texte:
          "Structures pour le handicap : IME, foyers, CHRS — un accompagnement de proximité, valorisant au quotidien.",
      },
      {
        icon: "🎈",
        texte:
          "Petite enfance et accompagnement scolaire (AESH, via l'Éducation nationale) — changer le quotidien d'un enfant en situation de handicap.",
      },
    ],
    debouchesConclusion:
      "🌟 À domicile, en EHPAD, en crèche ou à l'école : le DEAES vous ouvre des terrains d'action très différents, à choisir selon ce qui vous fait vibrer.",
    // 23/11/2026 : photo d'illustration (IA) partagée avec la page DEAS — même terrain (EHPAD).
    photoMetier: { base: "/photos/vae-deaes-photo", alt: "Une accompagnante propose une activité à deux personnes âgées", credit: "Age Cymru" },
    // 13/12/2026 (lot SEO : une partie propre à chaque diplôme, pour que Google ne voie plus
    // des pages diplôme presque identiques). Sources relues le 13/12/2026 : fiche RNCP42423
    // (France compétences, active, publiée le 22/06/2026, parcours depuis le 01/09/2026,
    // certificateur : ministère chargé de la solidarité ; arrêté du 30 août 2021 ; cinq blocs ;
    // prérequis à la validation : détenir l'AFGSU 2 ; voie « par expérience » : oui ; jury
    // nommé par le représentant de l'État dans la région). Intitulés des blocs recopiés de la
    // fiche ; pistes et exemples = conseil de méthode, pas des citations.
    referentiel: {
      titre: "Votre expérience couvre‑t‑elle les cinq blocs du DEAES ?",
      intro:
        "Le DEAES (arrêté du 30 août 2021) compte cinq blocs de compétences, les mêmes à domicile, en établissement et à l'école. Pour chaque bloc, voici l'intitulé officiel, le type de situation de votre parcours qui le prouve, et des exemples concrets. Vous n'avez pas besoin de tout cocher aujourd'hui : c'est ce qu'on regarde ensemble pendant la visio.",
      conclusion:
        "Vous vous reconnaissez dans trois ou quatre blocs, pas dans les cinq ? C'est fréquent. Pendant la visio, votre accompagnatrice reprend votre expérience bloc par bloc, vous dit si elle suffit pour le DEAES, et ce qu'il faudrait compléter le cas échéant.",
      blocs: [
        {
          intitule: "Accompagnement de la personne dans les actes essentiels de la vie quotidienne",
          piste: "Une situation où vous aidez une personne pour un geste du quotidien, en lui laissant faire ce qu'elle peut faire seule.",
          exemples:
            "Une aide à la toilette ou à l'habillage où vous respectez la pudeur et le rythme de la personne ; un repas adapté à un régime ou à une difficulté pour avaler ; un transfert du lit au fauteuil fait en sécurité.",
        },
        {
          intitule:
            "Accompagnement de la personne dans les actes de la vie quotidienne dans le respect de cette personne et des règles d'hygiène et de sécurité",
          piste: "Une situation où vous avez protégé la personne : un risque repéré, une règle d'hygiène appliquée, un refus respecté.",
          exemples:
            "Un risque de chute que vous avez signalé et réduit au domicile ; l'entretien du linge ou du logement fait selon les règles d'hygiène ; une personne qui refuse un soin, et la façon dont vous avez réagi.",
        },
        {
          intitule: "Accompagnement à la vie sociale et relationnelle de la personne",
          piste: "Une situation où vous avez aidé la personne à garder du lien : avec sa famille, avec les autres, avec l'extérieur.",
          exemples:
            "Une activité ou une sortie que vous avez proposée pour rompre l'isolement ; un échange délicat avec un proche ; un enfant que vous avez aidé à trouver sa place dans la classe ou dans le groupe.",
        },
        {
          intitule: "Positionnement en tant que travailleur social dans son contexte d'intervention",
          piste: "Une situation qui montre que vous connaissez votre rôle, ses limites, et les droits de la personne accompagnée.",
          exemples:
            "Une demande à laquelle vous n'avez pas répondu seul·e parce qu'elle dépassait votre fonction ; une information confidentielle que vous avez protégée ; la façon dont vous adaptez votre posture d'une personne à l'autre.",
        },
        {
          intitule:
            "Travail en équipe pluri-professionnelle, gestion des risques et traitement des informations liées à l'accompagnement de la personne",
          piste: "Une situation où l'information est passée entre vous et les autres professionnels, et a changé l'accompagnement.",
          exemples:
            "Une transmission écrite ou orale (cahier de liaison, logiciel, réunion) ; un changement d'état de santé que vous avez repéré et fait remonter ; votre place dans une réunion avec l'infirmière, l'enseignant ou le coordinateur.",
        },
      ],
      sourceLabel: "Arrêté du 30 août 2021 (fiche RNCP42423, France compétences)",
      sourceUrl: "https://www.francecompetences.fr/recherche/rncp/42423/",
    },
    enPratique: {
      titre: "La VAE DEAES en pratique",
      etapes: [
        {
          titre: "Qui peut se lancer",
          texte:
            "Il n'y a plus de durée minimale d'expérience. Ce qui compte, c'est le lien direct entre ce que vous faites et le métier : aider au quotidien des personnes âgées, malades ou en situation de handicap, à domicile, en établissement ou à l'école. L'expérience peut être salariée, bénévole ou d'aidant.",
        },
        {
          titre: "Livret 1 : la recevabilité",
          texte:
            "Vous décrivez vos expériences, et le certificateur vérifie qu'elles correspondent au métier. Il ne juge pas encore vos compétences. Le DEAES est délivré au nom du ministère chargé des solidarités.",
          lien: { href: "/blog/recevabilite-vae-guide-complet", label: "Ce que vérifie la recevabilité" },
        },
        {
          titre: "Livret 2 : votre dossier",
          texte:
            "Vous racontez, à la première personne, des situations réelles de votre travail, choisies pour couvrir les cinq blocs. France VAE compte en moyenne 4 à 6 mois de rédaction, à raison de 2 à 4 heures par semaine.",
          lien: { href: "/blog/livret-2-vae-guide-complet", label: "Remplir le livret 2" },
        },
        {
          titre: "Le jury",
          texte:
            "Le jury, nommé par l'État dans votre région, lit votre dossier, puis vous reçoit en entretien. Il peut valider tout le diplôme, une partie des blocs, ou refuser. Un bloc validé reste acquis.",
          lien: { href: "/blog/jury-vae-entretien-deroule-frais", label: "Comment se passe le jury" },
        },
        {
          titre: "Un point à préparer : l'AFGSU 2",
          texte:
            "La fiche officielle du DEAES demande de détenir l'AFGSU de niveau 2 (attestation de formation aux gestes et soins d'urgence) pour obtenir le diplôme. C'est une formation courte, à part de la VAE : on vérifie avec vous pendant la visio si vous l'avez déjà, et sinon comment l'obtenir à temps.",
        },
      ],
      agentsPublics:
        "Vous êtes AESH ou agent public (hôpital, EHPAD public, collectivité) ? C'est le même diplôme, mais la démarche passe par votre employeur : France VAE n'est pas encore ouvert aux agents publics, et le financement dépend de lui. Pour les AESH, tout est expliqué sur notre page VAE AESH.",
      sources: [
        { label: "France compétences, fiche RNCP42423 (DEAES)", url: "https://www.francecompetences.fr/recherche/rncp/42423/" },
        { label: "France VAE, fiche DEAES", url: "https://vae.gouv.fr/certifications/bb2e7187-476e-478d-ab77-c38a0cd6ae83/" },
        { label: "Service-Public.fr, fiche VAE", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2401" },
        { label: "France VAE, rédiger son dossier", url: "https://vae.gouv.fr/savoir-plus/articles/rediger-dossier-validation/" },
      ],
    },
    faq: [
      {
        question: "Quel est le niveau du DEAES ?",
        reponse:
          "Le DEAES est un diplôme d'État de niveau 3 (équivalent CAP/BEP). Il remplace depuis 2016 les anciens diplômes d'auxiliaire de vie sociale (DEAVS) et d'aide médico-psychologique (DEAMP), regroupés dans un référentiel commun.",
      },
      // Corrigé le 23/11/2026 : l'ancienne réponse parlait de « deux spécialités ». Le DEAES de
      // 2016 en avait trois, fusionnées par l'arrêté du 30 août 2021 (fiche RNCP42423 :
      // cinq blocs, aucune spécialité ; « AESH » parmi les emplois accessibles).
      {
        question: "Le DEAES a-t-il encore des spécialités ?",
        reponse:
          "Non. Depuis l'arrêté du 30 août 2021, les trois spécialités de 2016 (vie à domicile, vie en structure collective, éducation inclusive et vie ordinaire) sont fusionnées : c'est un seul diplôme, en cinq blocs de compétences, valable à domicile, en établissement comme à l'école.",
      },
      {
        question: "Quelle expérience faut-il pour viser le DEAES en VAE ?",
        reponse:
          "Il n'y a plus de durée minimale d'expérience. Une expérience d'accompagnement à domicile, en EHPAD, en structure pour le handicap ou en tant qu'AESH peut suffire à être recevable, si elle est en lien direct avec le métier.",
      },
      {
        question: "Faut-il un diplôme de secourisme pour obtenir le DEAES ?",
        reponse:
          "Oui : la fiche officielle du DEAES (RNCP42423) demande de détenir l'AFGSU de niveau 2, l'attestation de formation aux gestes et soins d'urgence. Elle s'obtient par une formation courte, à part de la VAE. Pendant la visio, on vérifie si vous l'avez déjà et, sinon, comment l'obtenir avant le jury.",
      },
      {
        question: "Peut-on valider seulement une partie du DEAES ?",
        reponse:
          "Oui. Le jury peut valider le diplôme entier ou seulement certains des cinq blocs. Un bloc validé reste acquis, et vous complétez ensuite les blocs manquants. Notre accompagnement continue quelle que soit la décision du jury.",
      },
      {
        question: "Le DEAES obtenu par VAE permet-il d'évoluer ensuite vers le DEES ?",
        reponse:
          "Oui, le DEAES est souvent une première étape reconnue dans un parcours d'évolution vers des diplômes de niveau supérieur comme le DEES, notamment via des passerelles de formation ou une nouvelle VAE.",
      },
    ],
    ctaTitre: "Prêt·e à savoir si vous êtes éligible au DEAES ?",
  },

  deeje: {
    slug: "deeje",
    sigle: "DEEJE",
    nomComplet: "Diplôme d'État d'Éducateur de Jeunes Enfants",
    niveau: "Niveau 6 (Bac+3)",
    metaTitle: "VAE DEEJE : devenir Éducateur de Jeunes Enfants | VAESocial",
    metaDescription:
      "Obtenez le DEEJE par la VAE grâce à votre expérience auprès de jeunes enfants. Diagnostic d'éligibilité gratuit en 4 questions, sans engagement.",
    heroSuffixe: "au DEEJE",
    heroIntro:
      "Auxiliaire de puériculture, animatrice ou faisant fonction en crèche, multi-accueil ou PMI : en 4 questions, vous savez si votre parcours est recevable, et ce qu'il faut pour aller jusqu'au jury.",
    heroParagraphe:
      "Le DEEJE est un diplôme d'État de niveau 6 (Bac+3) qui atteste de la capacité à accompagner le développement d'enfants de la naissance à 7 ans, en crèche, en PMI ou en établissement spécialisé. Par la VAE, votre expérience en structure petite enfance peut suffire à le valider, sans reprendre une formation complète.",
    publicIntro:
      "Vous travaillez déjà auprès de jeunes enfants ? Votre expérience peut être recevable pour une VAE DEEJE.",
    publicConcerne: [
      {
        titre: "Vous êtes auxiliaire de puériculture",
        texte:
          "Votre pratique quotidienne en crèche ou en structure petite enfance couvre une large part du référentiel du DEEJE, un diplôme de niveau supérieur.",
      },
      {
        titre: "Vous êtes assistant·e maternel·le agréé·e",
        texte:
          "Une expérience significative d'accompagnement du jeune enfant à domicile peut être valorisée dans le dossier de VAE.",
      },
      {
        titre: "Vous travaillez en crèche sans le diplôme d'État",
        texte:
          "Animateur·rice petite enfance, professionnel·le en crèche collective, familiale ou en halte-garderie : votre expérience reste votre meilleur argument.",
      },
    ],
    publicChips: [["Auxiliaire de puériculture", "Crèche"], ["Assistant·e maternel·le", "À domicile"], ["Crèche collective", "Crèche familiale", "Halte-garderie"]],
    debouchesIntro:
      "Le DEEJE ouvre principalement des postes dans les collectivités territoriales et le secteur de la petite enfance — au plus près des tout-petits :",
    debouches: [
      {
        icon: "🧸",
        texte:
          "Crèches collectives et familiales, haltes-garderies — accompagner l'éveil des tout-petits, jour après jour, dans leurs premières découvertes.",
      },
      {
        icon: "👶",
        texte:
          "Services de Protection Maternelle et Infantile (PMI) — un rôle de prévention et de soutien précieux auprès des familles.",
      },
      {
        icon: "🏥",
        texte:
          "CMPP et établissements médico-sociaux pour jeunes enfants — accompagner les enfants qui en ont le plus besoin.",
      },
      {
        icon: "🏛️",
        texte:
          "Mairies et collectivités territoriales — le principal recruteur du secteur, avec des postes stables et évolutifs.",
      },
    ],
    debouchesConclusion:
      "🌟 Chaque jour, contribuer à poser les toutes premières bases du développement d'un enfant : peu de métiers offrent un impact aussi concret.",
    noteReferentiel:
      "Le référentiel du DEEJE change en septembre 2026 (arrêté du 6 octobre 2025). Pour la VAE, les jurys réunis jusqu'en août 2027 évaluent encore sur l'ancien référentiel. Nous vérifions avec vous lequel s'applique à votre dossier.",
    nouveauReferentiel: true,
    // Intitulés des quatre blocs : fiche RNCP41745 (France Compétences, via mescertifs.fr) et communiqué
    // du ministère du 15/10/2025 ; recoupés le 21/10/2026. Pistes et exemples = conseil de méthode (comme DEES).
    referentiel: {
      titre: "Votre expérience couvre‑t‑elle les quatre blocs du DEEJE ?",
      intro:
        "Le nouveau référentiel du DEEJE (arrêté du 6 octobre 2025) compte quatre blocs de compétences. Les jurys de VAE l'appliquent à partir de septembre 2027 ; avant, ils évaluent encore sur l'ancien référentiel. Pour chaque bloc, voici l'intitulé officiel, le type de situation de votre parcours qui le prouve, et des exemples concrets. Vous n'avez pas besoin de tout cocher aujourd'hui : c'est ce qu'on regarde ensemble pendant la visio.",
      conclusion:
        "Vous vous reconnaissez dans deux ou trois blocs, pas dans les quatre ? C'est fréquent. Pendant la visio, votre accompagnatrice reprend votre expérience bloc par bloc, vous dit si elle suffit pour le DEEJE, et ce qu'il faudrait compléter le cas échéant.",
      blocs: [
        {
          intitule:
            "Concevoir et conduire un accompagnement socio-éducatif dans l'intérêt des jeunes enfants et de leur famille",
          piste:
            "Une situation où vous avez construit un accompagnement pour un enfant et sa famille, pas seulement appliqué le projet de la structure.",
          exemples:
            "Un projet d'accueil personnalisé que vous avez conçu et réajusté ; une période d'adaptation préparée avec les parents ; une famille en difficulté que vous avez repérée et accompagnée vers le bon relais.",
        },
        {
          intitule:
            "Favoriser et soutenir le développement harmonieux et l'épanouissement du jeune enfant",
          piste:
            "Une situation où vous avez agi sur l'environnement ou les activités à partir de ce que vous observiez chez l'enfant.",
          exemples:
            "Un aménagement d'espace pensé pour la motricité ou le jeu libre ; une activité d'éveil construite à partir de vos observations ; une observation partagée en équipe qui a changé votre pratique.",
        },
        {
          intitule:
            "S'inscrire dans une dynamique partenariale et territoriale en lien avec la mise en œuvre des politiques de cohésion sociale",
          piste:
            "Une situation de travail avec des partenaires extérieurs à votre structure : PMI, santé, école, collectivité, associations.",
          exemples:
            "Un relais avec la PMI ou un service de santé ; la préparation de l'entrée à l'école avec l'enseignant ; un projet mené avec la mairie, une médiathèque ou une association.",
        },
        {
          intitule: "S'inscrire dans un contexte professionnel du travail social",
          piste:
            "Une situation qui montre votre place dans l'institution et le recul que vous prenez sur votre pratique.",
          exemples:
            "Votre rôle dans le projet d'établissement ou de service ; l'accueil et le suivi d'un stagiaire ; un écrit professionnel (note, compte rendu de situation) ; une analyse de pratique dont vous avez tiré des changements concrets.",
        },
      ],
      sourceLabel: "Arrêté du 6 octobre 2025 relatif au DEEJE (Légifrance)",
      sourceUrl: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052384514",
      guide: {
        slug: "reforme-deeje-2026",
        label: "Réforme du DEEJE : ce qui change pour votre VAE",
      },
    },
    // 23/11/2026 : photo d'illustration (IA) partagée avec la page DEAP — même terrain (crèche).
    photoMetier: { base: "/photos/vae-deeje-photo", alt: "Une éducatrice accompagne des enfants pendant une activité de dessin", credit: "Rewired Digital" },
    faq: [
      {
        question: "Quel est le niveau du DEEJE ?",
        reponse:
          "Le DEEJE est un diplôme d'État de niveau 6 (Bac+3), au même niveau que le DEES, spécialisé sur l'accompagnement des enfants de la naissance à 7 ans.",
      },
      {
        question: "Le référentiel du DEEJE change-t-il en 2026 ?",
        reponse:
          "Oui, un nouveau référentiel entre en vigueur en septembre 2026. Pour la VAE, les jurys réunis jusqu'en août 2027 évaluent encore sur l'ancien référentiel ; les premiers jurys sur le nouveau ont lieu à partir de septembre 2027 (instruction du 16 mars 2026). Nous faisons le point avec vous sur la version applicable à votre dossier.",
      },
      {
        question: "Quelle expérience faut-il pour viser le DEEJE en VAE ?",
        reponse:
          "Depuis la réforme de janvier 2024, aucune durée minimale n'est exigée. Une expérience en crèche, en tant qu'assistant·e maternel·le ou auxiliaire de puériculture peut suffire à être recevable, quelle que soit sa durée.",
      },
      {
        question: "Où travaille-t-on après un DEEJE ?",
        reponse:
          "Principalement en crèche (collective ou familiale), en service de PMI, en établissement médico-social pour jeunes enfants, ou dans une collectivité territoriale — les mairies étant l'un des principaux recruteurs du secteur.",
      },
    ],
    ctaTitre: "Prêt·e à savoir si vous êtes éligible au DEEJE ?",
  },

  deme: {
    slug: "deme",
    sigle: "DEME",
    nomComplet: "Diplôme d'État de Moniteur-Éducateur",
    niveau: "Niveau 4 (Bac)",
    metaTitle: "VAE moniteur-éducateur (DEME) : accompagnement | VAESocial",
    metaDescription:
      "VAE moniteur-éducateur : obtenez le DEME grâce à votre expérience en IME, ESAT, MAS ou MECS. Conditions, livrets, jury, prix. Visio gratuite avant inscription.",
    heroSuffixe: "au DEME",
    heroIntro:
      "AES, surveillant de nuit ou faisant fonction de moniteur-éducateur en foyer, IME, ESAT ou MECS : en 4 questions, vous savez si votre parcours est recevable, et ce qu'il faut pour aller jusqu'au jury.",
    heroParagraphe:
      "Le DEME est un diplôme d'État de niveau 4 (équivalent Bac) qui atteste de la capacité à accompagner au quotidien des personnes en difficulté sociale ou en situation de handicap, en appui de l'éducateur spécialisé. Par la VAE, votre expérience de terrain en IME, ESAT, MAS ou MECS peut suffire à le valider, sans reprendre une formation complète.",
    publicIntro:
      "Vous accompagnez déjà des personnes en difficulté au quotidien ? Votre expérience peut être recevable pour une VAE DEME.",
    publicConcerne: [
      {
        titre: "Vous êtes AES ou AMP",
        texte:
          "Votre pratique quotidienne d'accompagnement couvre une bonne partie du référentiel du DEME, un diplôme de niveau supérieur.",
      },
      {
        titre: "Vous travaillez dans le champ du handicap",
        texte:
          "ESAT, MAS, IME : votre expérience de l'accompagnement éducatif et social peut être directement valorisée dans le dossier.",
      },
      {
        titre: "Vous exercez en protection de l'enfance ou en prévention",
        texte:
          "MECS, prévention spécialisée, insertion sociale : votre pratique de terrain reste votre meilleur argument pour obtenir le DEME.",
      },
    ],
    publicChips: [["AES", "AMP"], ["ESAT", "MAS", "IME"], ["MECS", "Prévention spécialisée", "Insertion sociale"]],
    debouchesIntro:
      "Le DEME ouvre principalement des postes dans le secteur privé associatif, sur des terrains d'action très concrets :",
    debouches: [
      {
        icon: "🧩",
        texte:
          "Handicap : ESAT, MAS, IME — un accompagnement au plus près du quotidien, en appui direct de l'éducateur spécialisé.",
      },
      {
        icon: "🛡️",
        texte:
          "Protection de l'enfance : MECS, prévention spécialisée — être un repère stable pour des jeunes qui en ont besoin.",
      },
      {
        icon: "🏥",
        texte:
          "Secteur de la santé : établissements hospitaliers — accompagner des patients au-delà du seul soin médical.",
      },
      {
        icon: "🌱",
        texte:
          "Insertion sociale et professionnelle — aider concrètement des personnes à reprendre pied dans leur parcours de vie.",
      },
    ],
    debouchesConclusion:
      "🌟 Handicap, protection de l'enfance, insertion : le DEME ouvre des postes de terrain, au plus près des personnes accompagnées.",
    // Référentiel du DEME : arrêté du 5 juillet 2024 (JO du 6 juillet 2024), en vigueur
    // depuis le 1er septembre 2024, trois blocs de compétences, fiche RNCP39643. Intitulés
    // recopiés de l'annexe I (relus le 18/11/2026 sur vae.education.gouv.fr et sur France
    // compétences). Ce n'est PAS la réforme de septembre 2026 (arrêtés du 6 octobre 2025) :
    // `nouveauReferentiel` reste absent, pas de pastille. Pistes et exemples = conseil de
    // méthode, pas des citations.
    // 23/11/2026 : photo d'illustration (IA) partagée avec la page DEES — même terrain (MECS, IME) ;
    // à remplacer par une photo propre au DEME quand le quota Canva le permettra.
    photoMetier: { base: "/photos/vae-deme-photo", alt: "Une professionnelle à l'écoute d'adolescentes", credit: "Timur Shakerzianov" },
    referentiel: {
      titre: "Votre expérience couvre‑t‑elle les trois blocs du DEME ?",
      intro:
        "Le référentiel du DEME (arrêté du 5 juillet 2024) compte trois blocs de compétences. Pour chaque bloc, voici l'intitulé officiel, le type de situation de votre parcours qui le prouve, et des exemples concrets. La communication professionnelle n'est pas un bloc à part : le jury la regarde dans chacun des trois. Vous n'avez pas besoin de tout cocher aujourd'hui : c'est ce qu'on regarde ensemble pendant la visio.",
      conclusion:
        "Vous vous reconnaissez dans un ou deux blocs, pas dans les trois ? C'est fréquent. Pendant la visio, votre accompagnatrice reprend votre expérience bloc par bloc, vous dit si elle suffit pour le DEME, et ce qu'il faudrait compléter le cas échéant.",
      blocs: [
        {
          intitule: "Contribuer à l'accompagnement socio-éducatif dans une logique de parcours",
          piste:
            "Une situation où vous avez accompagné une personne au quotidien, dans la durée, en tenant compte de son projet.",
          exemples:
            "Les levers, les repas, les sorties ou les soirées que vous organisez en foyer, en IME ou en MECS ; un jeune ou un adulte que vous suivez depuis plusieurs mois et dont vous avez soutenu les progrès.",
        },
        {
          intitule: "Contribuer au projet éducatif spécialisé dans une visée inclusive",
          piste:
            "Une situation où vous avez pris part à un projet éducatif : une activité, un atelier, un objectif fixé avec la personne.",
          exemples:
            "Un atelier cuisine, sport ou autonomie dans les transports que vous avez monté ou animé ; votre part dans l'écriture ou le suivi d'un projet personnalisé ; une sortie pensée pour ouvrir la personne sur l'extérieur.",
        },
        {
          intitule:
            "S'inscrire dans un travail d'équipe et partenarial pour assurer la continuité des accompagnements dans une logique de parcours",
          piste:
            "Une situation de travail avec vos collègues et avec des partenaires extérieurs : famille, école, soignants, autres services.",
          exemples:
            "Les transmissions et les réunions d'équipe auxquelles vous participez ; un écrit que vous rédigez (cahier de liaison, note d'observation) ; un échange avec une famille, un enseignant ou un service de soins pour que le suivi ne s'interrompe pas.",
        },
      ],
      sourceLabel: "Arrêté du 5 juillet 2024, annexe I (fiche RNCP39643, France compétences)",
      sourceUrl: "https://www.francecompetences.fr/recherche/rncp/39643/",
    },
    enPratique: {
      titre: "La VAE DEME en pratique",
      etapes: [
        {
          titre: "Qui peut se lancer",
          texte:
            "Il n'y a plus de durée minimale d'expérience. Ce qui compte, c'est le lien direct entre ce que vous faites et le métier : accompagner au quotidien des enfants, des jeunes ou des adultes en difficulté ou en situation de handicap. L'expérience peut être salariée, bénévole ou d'aidant.",
        },
        {
          titre: "Livret 1 : la recevabilité",
          texte:
            "Vous décrivez vos expériences, et le certificateur vérifie qu'elles correspondent au métier. Il ne juge pas encore vos compétences. Pour le DEME, le certificateur est le rectorat.",
          lien: { href: "/blog/recevabilite-vae-guide-complet", label: "Ce que vérifie la recevabilité" },
        },
        {
          titre: "Livret 2 : votre dossier",
          texte:
            "Vous racontez, à la première personne, des situations réelles de votre travail, choisies pour couvrir les trois blocs du diplôme. France VAE compte en moyenne 4 à 6 mois de rédaction, à raison de 2 à 4 heures par semaine.",
          lien: { href: "/blog/livret-2-vae-guide-complet", label: "Remplir le livret 2" },
        },
        {
          titre: "Le jury",
          texte:
            "Le jury lit votre dossier, puis vous reçoit en entretien. Il peut valider tout le diplôme, une partie des blocs, ou refuser. Un bloc validé reste acquis : il ne vous reste alors que les autres à compléter.",
          lien: { href: "/blog/jury-vae-entretien-deroule-frais", label: "Comment se passe le jury" },
        },
      ],
      agentsPublics:
        "Vous êtes agent public (hôpital, collectivité, État) ? C'est le même diplôme, mais la démarche passe par le service RH de votre employeur : France VAE n'est pas encore ouvert aux agents publics. Le financement dépend aussi de votre employeur. On regarde votre cas pendant la visio.",
      sources: [
        { label: "Service-Public.fr, fiche VAE", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2401" },
        { label: "France VAE, rédiger son dossier", url: "https://vae.gouv.fr/savoir-plus/articles/rediger-dossier-validation/" },
        { label: "Ministère des Solidarités, la VAE", url: "https://solidarites.gouv.fr/VAE" },
        {
          label: "Arrêté du 5 juillet 2024 (DEME)",
          url: "https://vae.education.gouv.fr/uploads/img/poitiers/Referentiel-DEME-2024_JO-N%C2%B0-159-du-6-juillet-2024.pdf",
        },
      ],
    },
    faq: [
      {
        question: "Quel est le niveau du DEME ?",
        reponse:
          "Le DEME est un diplôme d'État de niveau 4, équivalent au baccalauréat, qui forme à l'accompagnement éducatif au quotidien en appui de l'éducateur spécialisé.",
      },
      {
        question: "Quelle expérience faut-il pour viser le DEME en VAE ?",
        reponse:
          "Aucune durée minimale n'est exigée : il n'est plus nécessaire de justifier d'un an d'expérience. Votre expérience, salariée, bénévole ou d'aidant, doit avoir un rapport direct avec le métier de moniteur-éducateur : accompagner au quotidien, en foyer, IME, ESAT, MAS ou MECS par exemple. Si vous n'avez jamais accompagné de personnes au quotidien, la VAE n'est pas la bonne voie.",
      },
      {
        question: "Sur quel référentiel le jury évalue-t-il le DEME ?",
        reponse:
          "Sur le référentiel fixé par l'arrêté du 5 juillet 2024 : trois blocs de compétences (accompagnement socio-éducatif, projet éducatif spécialisé, travail d'équipe et partenarial). La communication professionnelle est évaluée dans chacun des blocs. Pendant la visio, on regarde avec vous ce que votre expérience couvre déjà.",
      },
      {
        question: "Peut-on valider seulement une partie du DEME ?",
        reponse:
          "Oui. Le jury peut valider le diplôme entier ou seulement certains blocs. Un bloc validé reste acquis, et vous complétez ensuite les blocs manquants. Notre accompagnement continue quelle que soit la décision du jury.",
      },
      {
        question: "Le DEME permet-il ensuite d'évoluer vers le DEES ?",
        reponse:
          "Oui, de nombreux moniteurs-éducateurs poursuivent leur parcours vers le DEES, diplôme de niveau supérieur, soit par la formation, soit par une nouvelle VAE une fois leur expérience enrichie.",
      },
      {
        question: "Combien coûte une VAE DEME ?",
        reponse:
          "Notre accompagnement coûte entre 1 800 et 3 500 €, selon le nombre d'heures nécessaires (10 à 35 h). Il est finançable par le CPF et par les autres dispositifs présentés plus haut. Le montant exact vous est donné dans un devis, avant tout engagement.",
      },
    ],
    ctaTitre: "Prêt·e à savoir si vous êtes éligible au DEME ?",
  },

  // ---------------------------------------------------------------------
  // DEAP — ajouté le 03/09/2026.
  //
  // Faits vérifiés le 03/09/2026 sur France Compétences (fiche RNCP40743,
  // "DE - Auxiliaire de puériculture") : fiche ACTIVE, enregistrée du
  // 01/09/2025 au 01/09/2029, NIVEAU 4, voie "Par expérience" (VAE) ouverte,
  // certificateur Ministère de la Santé et de la Prévention.
  //
  // Rien d'autre n'est affirmé ici : aucun taux d'insertion, aucun salaire,
  // aucun pourcentage d'employeurs — ces chiffres n'ont pas été vérifiés pour
  // ce diplôme et n'ont donc rien à faire sur la page (règle "real data only").
  // ---------------------------------------------------------------------
  "auxiliaire-puericulture": {
    slug: "auxiliaire-puericulture",
    sigle: "DEAP",
    nomComplet: "Diplôme d'État d'Auxiliaire de Puériculture",
    niveau: "Niveau 4 (Bac)",
    metaTitle: "VAE Auxiliaire de Puériculture (DEAP) | VAESocial",
    metaDescription:
      "VAE auxiliaire de puériculture : obtenez le DEAP grâce à votre expérience en crèche, maternité ou pédiatrie. Les 5 blocs, les étapes, le jury. Visio gratuite.",
    heroSuffixe: "au DEAP",
    heroIntro:
      "Agent de crèche, assistante maternelle, ASH ou aide-soignante en pédiatrie ou en maternité : en 4 questions, vous savez si votre parcours est recevable, et ce qu'il faut pour aller jusqu'au jury.",
    heroParagraphe:
      "Le DEAP est un diplôme d'État de niveau 4 (équivalent Bac) qui atteste de la capacité à prendre soin de l'enfant de la naissance à l'adolescence et à accompagner sa famille, en maternité, en service de pédiatrie, en PMI ou en structure d'accueil du jeune enfant. La validation des acquis de l'expérience est une voie d'accès officielle à ce diplôme : votre pratique quotidienne des soins et de l'éveil du jeune enfant peut suffire à le valider, sans reprendre une formation complète.",
    publicIntro:
      "Vous vous occupez déjà d'enfants au quotidien, sans avoir le diplôme d'État ? Votre expérience peut être recevable pour une VAE DEAP.",
    publicConcerne: [
      {
        titre: "Vous travaillez en crèche ou en multi-accueil",
        texte:
          "Agente de crèche, animatrice petite enfance, professionnelle en micro-crèche ou en halte-garderie : les soins, les repas, le change, l'éveil et la surveillance que vous assurez chaque jour sont au cœur du référentiel du DEAP.",
      },
      {
        titre: "Vous êtes assistante maternelle ou garde d'enfants",
        texte:
          "Une expérience suivie auprès de jeunes enfants à domicile, agréée ou en emploi direct, peut être valorisée dans le dossier — c'est la nature des missions qui compte, pas le lieu d'exercice.",
      },
      {
        titre: "Vous exercez en milieu hospitalier auprès d'enfants",
        texte:
          "Agente des services hospitaliers, aide-soignante ou faisant fonction en maternité, en néonatalogie ou en pédiatrie : votre pratique des soins au jeune enfant est directement transposable.",
      },
    ],
    publicChips: [["Crèche", "Micro-crèche", "Halte-garderie"], ["Assistante maternelle", "Garde d'enfants"], ["Maternité", "Néonatalogie", "Pédiatrie"]],
    debouchesIntro:
      "Le DEAP est un diplôme d'État délivré par le ministère chargé de la Santé, et il ouvre des portes dans deux univers très différents — le soin et l'accueil du jeune enfant :",
    debouches: [
      {
        icon: "🍼",
        texte:
          "Maternité et néonatalogie — accompagner les tout premiers jours d'un enfant et rassurer des parents qui découvrent tout en même temps.",
      },
      {
        icon: "🏥",
        texte:
          "Services de pédiatrie — prendre soin d'enfants hospitalisés et être, pour eux, le visage rassurant du quotidien.",
      },
      {
        icon: "🧸",
        texte:
          "Crèches, micro-crèches, multi-accueils et haltes-garderies — l'éveil, les soins et la sécurité affective des tout-petits, jour après jour.",
      },
      {
        icon: "👶",
        texte:
          "Services de Protection Maternelle et Infantile (PMI) — la prévention et le soutien aux familles, au plus près de leur réalité.",
      },
    ],
    debouchesConclusion:
      "🌟 Un diplôme d'État reconnu à l'hôpital comme en crèche : peu de métiers de la petite enfance offrent autant de terrains possibles avec un seul diplôme.",
    // 23/11/2026 : photo d'illustration générée par IA (Canva), demande d'Arthur ; légende
    // « Photo d'illustration » affichée par le gabarit.
    photoMetier: { base: "/photos/vae-deap-photo", alt: "Pesée d'un nouveau-né par un professionnel de santé", credit: "Christian Bowen" },
    noteReferentiel:
      "Le DEAP est délivré par le ministère chargé de la Santé. Les modalités du parcours VAE (recevabilité, épreuves complémentaires éventuelles) sont fixées par le certificateur et peuvent évoluer : nous vérifions avec vous les conditions exactes qui s'appliquent à votre dossier avant tout engagement.",
    // Référentiel du DEAP : arrêté du 10 juin 2021 (JO du 12 juin 2021, NOR SSAH2110961A),
    // cinq blocs de compétences, fiche RNCP40743 (active jusqu'au 01/09/2029, niveau 4,
    // certificateur : ministère chargé de la santé, voie « par expérience » ouverte).
    // Intitulés recopiés de la fiche France compétences et de l'annexe de l'arrêté, relus le
    // 18/11/2026 (seule retouche : majuscule accentuée et « œ »). Pistes et exemples = conseil
    // de méthode, pas des citations. Pas la réforme de septembre 2026 : pas de pastille.
    // Pas de prix affiché : le prix de l'accompagnement DEAP n'a pas été confirmé par Arthur.
    referentiel: {
      titre: "Votre expérience couvre‑t‑elle les cinq blocs du DEAP ?",
      intro:
        "Le référentiel du DEAP (arrêté du 10 juin 2021) compte cinq blocs de compétences. Pour chaque bloc, voici l'intitulé officiel, le type de situation de votre parcours qui le prouve, et des exemples concrets. Vous n'avez pas besoin de tout cocher aujourd'hui : c'est ce qu'on regarde ensemble pendant la visio.",
      conclusion:
        "Vous vous reconnaissez dans trois ou quatre blocs, pas dans les cinq ? C'est fréquent. Pendant la visio, votre accompagnatrice reprend votre expérience bloc par bloc, vous dit si elle suffit pour le DEAP, et ce qu'il faudrait compléter le cas échéant.",
      blocs: [
        {
          intitule:
            "Accompagnement et soins de l'enfant dans les activités de sa vie quotidienne et de sa vie sociale",
          piste:
            "Une situation où vous vous êtes occupé d'un enfant au quotidien, en vous adaptant à lui, et une activité d'éveil que vous avez préparée.",
          exemples:
            "Les repas, le change, la toilette, l'endormissement que vous assurez chaque jour ; un atelier de motricité, de lecture ou de jeu que vous avez monté pour un enfant ou un petit groupe ; un risque que vous avez repéré et évité.",
        },
        {
          intitule: "Évaluation de l'état clinique et mise en œuvre de soins adaptés en collaboration",
          piste:
            "Une situation où vous avez observé l'état d'un enfant, donné l'alerte et fait un soin, en lien avec l'infirmière ou la puéricultrice.",
          exemples:
            "Une fièvre, une gêne pour respirer, un enfant qui ne mange plus : ce que vous avez vu, mesuré et transmis ; un soin que vous faites selon le protocole du service ou de la crèche ; la façon dont vous portez et installez un bébé.",
        },
        {
          intitule:
            "Information et accompagnement des personnes et de leur entourage, des professionnels et des apprenants",
          piste:
            "Une situation d'échange avec des parents, et une autre où vous avez montré le travail à une collègue ou à une stagiaire.",
          exemples:
            "L'accueil du matin et les transmissions du soir aux parents ; un conseil donné sur le sommeil, l'allaitement ou l'alimentation ; l'accueil d'une stagiaire ou d'une nouvelle collègue à qui vous avez expliqué les gestes.",
        },
        {
          intitule:
            "Entretien de l'environnement immédiat de la personne et des matériels liés aux activités en tenant compte du lieu et des situations d'intervention",
          piste:
            "Une situation où vous avez nettoyé et désinfecté les lieux et le matériel en suivant les règles d'hygiène, et un problème que vous avez signalé.",
          exemples:
            "Le nettoyage des lits, des plans de change, des jouets ou de la biberonnerie ; le respect des protocoles d'hygiène ; un matériel abîmé ou une anomalie que vous avez repérés et fait remonter.",
        },
        {
          intitule:
            "Travail en équipe pluri-professionnelle et traitement des informations liées aux activités de soins, à la qualité/gestion des risques",
          piste:
            "Une situation de travail avec l'équipe : ce que vous notez, ce que vous transmettez, et comment vous vous organisez.",
          exemples:
            "Les transmissions écrites et orales, le cahier de liaison ou le dossier de soins ; une réunion d'équipe où vous avez apporté vos observations ; un incident que vous avez signalé pour qu'il ne se reproduise pas.",
        },
      ],
      sourceLabel: "Arrêté du 10 juin 2021, référentiel de certification (fiche RNCP40743, France compétences)",
      sourceUrl: "https://www.francecompetences.fr/recherche/rncp/40743/",
    },
    enPratique: {
      titre: "La VAE DEAP en pratique",
      etapes: [
        {
          titre: "Qui peut se lancer",
          texte:
            "Il n'y a plus de durée minimale d'expérience. Ce qui compte, c'est le lien direct entre ce que vous faites et le métier : prendre soin d'enfants au quotidien (soins, repas, change, éveil, surveillance), en crèche, à domicile, en maternité ou en pédiatrie. L'expérience peut être salariée, bénévole ou d'aidant.",
        },
        {
          titre: "Livret 1 : la recevabilité",
          texte:
            "Vous décrivez vos expériences, et le certificateur vérifie qu'elles correspondent au métier. Il ne juge pas encore vos compétences. Pour le DEAP, le certificateur est le ministère chargé de la Santé.",
          lien: { href: "/blog/recevabilite-vae-guide-complet", label: "Ce que vérifie la recevabilité" },
        },
        {
          titre: "Livret 2 : votre dossier",
          texte:
            "Vous racontez, à la première personne, des situations réelles de votre travail, choisies pour couvrir les cinq blocs du diplôme. France VAE compte en moyenne 4 à 6 mois de rédaction, à raison de 2 à 4 heures par semaine.",
          lien: { href: "/blog/livret-2-vae-guide-complet", label: "Remplir le livret 2" },
        },
        {
          titre: "Le jury",
          texte:
            "Le jury lit votre dossier, puis vous reçoit en entretien. Il peut valider tout le diplôme, une partie des blocs, ou refuser. Un bloc validé reste acquis : il ne vous reste alors que les autres à compléter. Pour exercer comme auxiliaire de puériculture, il faut le diplôme complet, donc les cinq blocs.",
          lien: { href: "/blog/jury-vae-entretien-deroule-frais", label: "Comment se passe le jury" },
        },
      ],
      agentsPublics:
        "Vous êtes agent public (hôpital, collectivité, État) ? C'est le même diplôme, mais la démarche passe par le service RH de votre employeur : France VAE n'est pas encore ouvert aux agents publics. Le financement dépend aussi de votre employeur. On regarde votre cas pendant la visio.",
      sources: [
        { label: "Service-Public.fr, fiche VAE", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2401" },
        { label: "France VAE, rédiger son dossier", url: "https://vae.gouv.fr/savoir-plus/articles/rediger-dossier-validation/" },
        { label: "France compétences, fiche RNCP40743 (DEAP)", url: "https://www.francecompetences.fr/recherche/rncp/40743/" },
      ],
    },
    faq: [
      {
        question: "Peut-on vraiment obtenir le DEAP par la VAE ?",
        reponse:
          "Oui. La voie « par expérience » est officiellement ouverte sur la fiche du diplôme d'État d'auxiliaire de puériculture au Répertoire national des certifications professionnelles. C'est une voie d'accès à part entière, au même titre que la formation initiale ou l'apprentissage.",
      },
      {
        question: "Quel est le niveau du DEAP ?",
        reponse:
          "Le DEAP est un diplôme d'État de niveau 4, équivalent au baccalauréat. Il est délivré par le ministère chargé de la Santé et de la Prévention.",
      },
      {
        question: "Le diplôme obtenu par VAE est-il le même qu'en formation ?",
        reponse:
          "Oui. C'est le même diplôme d'État, avec les mêmes droits et les mêmes possibilités d'exercice. La voie d'obtention n'est pas mentionnée sur le diplôme.",
      },
      {
        question: "Quelle expérience faut-il pour viser le DEAP en VAE ?",
        reponse:
          "Aucune durée minimale n'est exigée : il n'est plus nécessaire de justifier d'un an d'expérience. Votre expérience, salariée, bénévole ou d'aidant, doit avoir un rapport direct avec le métier d'auxiliaire de puériculture : prendre soin d'enfants au quotidien, en crèche, à domicile, en maternité, en pédiatrie ou en PMI par exemple. Si vous ne vous êtes jamais occupé d'enfants au quotidien, la VAE n'est pas la bonne voie.",
      },
      {
        question: "Sur quel référentiel le jury évalue-t-il le DEAP ?",
        reponse:
          "Sur le référentiel fixé par l'arrêté du 10 juin 2021 : cinq blocs de compétences (accompagnement et soins de l'enfant, état clinique et soins adaptés, information des familles et des collègues, entretien des lieux et du matériel, travail en équipe et transmissions). Pendant la visio, on regarde avec vous ce que votre expérience couvre déjà.",
      },
      {
        question: "Peut-on valider seulement une partie du DEAP ?",
        reponse:
          "Oui. Le jury peut valider le diplôme entier ou seulement certains blocs. Un bloc validé reste acquis, et vous complétez ensuite les blocs manquants. En revanche, pour exercer comme auxiliaire de puériculture, il faut le diplôme complet. Notre accompagnement continue quelle que soit la décision du jury.",
      },
      {
        question: "Faut-il arrêter de travailler pendant la VAE ?",
        reponse:
          "Non. L'accompagnement se fait à distance, en visio, avec des séances organisées autour de votre emploi du temps. C'est d'ailleurs votre activité en cours qui alimente votre dossier.",
      },
    ],
    ctaTitre: "Prêt·e à savoir si vous êtes éligible au DEAP ?",
  },

  // ---------------------------------------------------------------------
  // DEAS — ajouté le 19/11/2026, avant le lancement de la campagne Google Ads DEAS.
  //
  // Faits vérifiés le 19/11/2026 sur France compétences (fiche RNCP40692,
  // « DE - Aide-Soignant ») : fiche ACTIVE, publiée le 02/06/2025, enregistrée
  // jusqu'au 01/09/2029, NIVEAU 4, certificateur ministère chargé de la santé,
  // voie « Par expérience » ouverte, cinq blocs de compétences, « la certification
  // professionnelle doit être acquise en totalité pour permettre l'exercice du
  // métier », AFGSU de niveau 2 « obligatoire pour obtenir la certification ».
  // Elle remplace la fiche RNCP35830. Référentiel : arrêté du 10 juin 2021 modifié.
  //
  // NON VÉRIFIÉ : l'arrêté du 28 mars 2022 sur la VAE du DEAS (NOR SSAH2209995A)
  // n'a pas pu être lu sur Légifrance le 19/11 ; « un bloc validé reste acquis »
  // et « plus de durée minimale » reprennent la règle générale déjà publiée sur
  // /dees, /deme et /auxiliaire-puericulture.
  //
  // Rien d'autre n'est affirmé ici : aucun salaire, aucun taux d'insertion,
  // aucun chiffre de recrutement. Pas de prix affiché : le prix de
  // l'accompagnement DEAS n'a pas été confirmé par Arthur. Thème rose (voir plus
  // bas). Pas la réforme de septembre 2026 : pas de pastille.
  // ---------------------------------------------------------------------
  "aide-soignant": {
    slug: "aide-soignant",
    sigle: "DEAS",
    nomComplet: "Diplôme d'État d'Aide-Soignant",
    niveau: "Niveau 4 (Bac)",
    // Thème rose, comme la page DEAP (demande d'Arthur du 19/11/2026, 20 h 34) : les deux
    // diplômes de santé partagent la même couleur, le social reste en vert.
    metaTitle: "VAE Aide-Soignant (DEAS) | VAESocial",
    metaDescription:
      "VAE aide-soignant : obtenez le DEAS grâce à votre expérience à l'hôpital, en EHPAD ou à domicile. Les 5 blocs, les étapes, le jury. Visio gratuite.",
    heroSuffixe: "au DEAS",
    heroIntro:
      "ASH, agent de soins, auxiliaire de vie ou faisant fonction d'aide-soignante à l'hôpital, en EHPAD ou à domicile : en 4 questions, vous savez si votre parcours est recevable, et ce qu'il faut pour aller jusqu'au jury.",
    heroParagraphe:
      "Le DEAS est un diplôme d'État de niveau 4 (équivalent Bac), délivré par le ministère chargé de la Santé. Il atteste de la capacité à accompagner une personne dans les gestes de sa vie quotidienne et à réaliser des soins adaptés à son état, en collaboration avec l'infirmier. La validation des acquis de l'expérience est une voie d'accès officielle à ce diplôme : votre pratique quotidienne auprès des patients ou des résidents peut suffire à le valider, sans reprendre une formation complète.",
    publicIntro:
      "Vous faites déjà, au quotidien, le travail d'une aide-soignante, sans avoir le diplôme d'État ? Votre expérience peut être recevable pour une VAE DEAS.",
    publicConcerne: [
      {
        titre: "Vous travaillez à l'hôpital ou en clinique",
        texte:
          "ASH, agent de soins ou faisant fonction d'aide-soignante à l'hôpital ou en clinique : si vous aidez aux toilettes, aux repas, à l'installation et à la surveillance des patients aux côtés de l'équipe soignante, cette pratique est au cœur du référentiel du DEAS.",
      },
      {
        titre: "Vous exercez en EHPAD ou en établissement médico-social",
        texte:
          "Auxiliaire de vie, agent d'accompagnement, AES ou AMP en EHPAD, en MAS ou en foyer d'accueil médicalisé : l'aide à la toilette, aux repas et aux déplacements, et l'attention que vous portez à l'état des résidents, peuvent être valorisées dans le dossier.",
      },
      {
        titre: "Vous intervenez à domicile",
        texte:
          "Auxiliaire de vie, aide à domicile ou salariée d'un SSIAD : c'est la nature des gestes que vous réalisez auprès des personnes qui compte, pas le lieu d'exercice.",
      },
    ],
    publicChips: [["ASH", "Agent de soins", "Hôpital", "Clinique"], ["EHPAD", "MAS", "Foyer d'accueil médicalisé"], ["Auxiliaire de vie", "Aide à domicile", "SSIAD"]],
    debouchesIntro:
      "Le DEAS est le diplôme d'État exigé pour exercer comme aide-soignant — et il s'exerce dans des lieux très différents, dans le public comme dans le privé :",
    debouches: [
      {
        icon: "🏥",
        texte:
          "Hôpitaux et cliniques — au plus près des patients, au sein de l'équipe soignante, de jour comme de nuit.",
      },
      {
        icon: "🏡",
        texte:
          "EHPAD et unités de soins de longue durée — accompagner des personnes âgées dans la durée, et devenir pour elles un repère du quotidien.",
      },
      {
        icon: "🤲",
        texte:
          "Établissements pour personnes en situation de handicap (MAS, foyers d'accueil médicalisé) — des soins et un accompagnement adaptés à chaque personne.",
      },
      {
        icon: "🚗",
        texte:
          "Soins à domicile (SSIAD, hospitalisation à domicile) — permettre à une personne de rester chez elle, avec une vraie autonomie dans votre travail.",
      },
    ],
    debouchesConclusion:
      "🌟 Avec le diplôme, vous exercez sous votre vrai titre : à l'hôpital, en EHPAD ou à domicile, le DEAS est le même partout.",
    photoMetier: { base: "/photos/vae-deas-photo", alt: "Une soignante souriante auprès d'une patiente âgée", credit: "Age Cymru" },
    noteReferentiel:
      "Le DEAS est délivré par le ministère chargé de la Santé. Les modalités du parcours VAE (recevabilité, attestation de formation aux gestes et soins d'urgence, compléments éventuels) sont fixées par le certificateur et peuvent évoluer : nous vérifions avec vous les conditions exactes qui s'appliquent à votre dossier avant tout engagement.",
    // Intitulés des cinq blocs recopiés de la fiche RNCP40692 (France compétences), relus le
    // 19/11/2026 (seule retouche : majuscule accentuée de « Évaluation »). Les blocs 2 à 5
    // portent le même intitulé que ceux du DEAP ; le bloc 1 parle de « la personne » et non de
    // « l'enfant ». Pistes et exemples = conseil de méthode, pas des citations.
    referentiel: {
      titre: "Votre expérience couvre‑t‑elle les cinq blocs du DEAS ?",
      intro:
        "Le référentiel du DEAS (arrêté du 10 juin 2021) compte cinq blocs de compétences. Pour chaque bloc, voici l'intitulé officiel, le type de situation de votre parcours qui le prouve, et des exemples concrets. Vous n'avez pas besoin de tout cocher aujourd'hui : c'est ce qu'on regarde ensemble pendant la visio.",
      conclusion:
        "Vous vous reconnaissez dans trois ou quatre blocs, pas dans les cinq ? C'est fréquent. Pendant la visio, votre accompagnatrice reprend votre expérience bloc par bloc, vous dit si elle suffit pour le DEAS, et ce qu'il faudrait compléter le cas échéant.",
      blocs: [
        {
          intitule:
            "Accompagnement et soins de la personne dans les activités de sa vie quotidienne et de sa vie sociale",
          piste:
            "Une situation où vous avez aidé une personne dans les gestes de sa journée, en vous adaptant à elle, et un risque que vous avez repéré à temps.",
          exemples:
            "La toilette, l'habillage, l'aide au repas ou au lever que vous assurez chaque jour ; ce que vous changez dans votre façon de faire selon la personne ; une chute, une fausse route ou une rougeur que vous avez su prévenir.",
        },
        {
          intitule: "Évaluation de l'état clinique et mise en œuvre de soins adaptés en collaboration",
          piste:
            "Une situation où vous avez observé l'état d'une personne, donné l'alerte et réalisé un soin, en lien avec l'infirmière.",
          exemples:
            "Une douleur, une fièvre, une personne qui ne s'alimente plus ou qui n'est pas comme d'habitude : ce que vous avez vu, mesuré et transmis ; un soin que vous faites selon le protocole du service ; la façon dont vous installez et déplacez une personne sans vous blesser ni la blesser.",
        },
        {
          intitule:
            "Information et accompagnement des personnes et de leur entourage, des professionnels et des apprenants",
          piste:
            "Une situation d'échange avec une personne ou avec sa famille, et une autre où vous avez montré le travail à une collègue ou à une stagiaire.",
          exemples:
            "Les explications que vous donnez avant un soin ; un moment difficile où vous avez rassuré une famille ; l'accueil d'une stagiaire ou d'une nouvelle collègue à qui vous avez expliqué les gestes.",
        },
        {
          intitule:
            "Entretien de l'environnement immédiat de la personne et des matériels liés aux activités en tenant compte du lieu et des situations d'intervention",
          piste:
            "Une situation où vous avez nettoyé et désinfecté une chambre et du matériel en suivant les règles d'hygiène, et un problème que vous avez signalé.",
          exemples:
            "La réfection d'un lit, l'entretien d'une chambre après un départ, le nettoyage d'un fauteuil ou d'un lève-personne ; le respect des protocoles d'hygiène et du tri du linge et des déchets ; un matériel abîmé que vous avez repéré et fait remonter.",
        },
        {
          intitule:
            "Travail en équipe pluri-professionnelle et traitement des informations liées aux activités de soins, à la qualité/gestion des risques",
          piste:
            "Une situation de travail avec l'équipe : ce que vous notez, ce que vous transmettez, et comment vous vous organisez.",
          exemples:
            "Les transmissions écrites et orales, le dossier de soins ; une relève où vous avez apporté vos observations ; un incident que vous avez signalé pour qu'il ne se reproduise pas.",
        },
      ],
      sourceLabel: "Arrêté du 10 juin 2021, référentiel de certification (fiche RNCP40692, France compétences)",
      sourceUrl: "https://www.francecompetences.fr/recherche/rncp/40692/",
    },
    enPratique: {
      titre: "La VAE DEAS en pratique",
      etapes: [
        {
          titre: "Qui peut se lancer",
          texte:
            "Il n'y a plus de durée minimale d'expérience. Ce qui compte, c'est le lien direct entre ce que vous faites et le métier : aider des personnes pour la toilette, les repas et les déplacements, surveiller leur état et le transmettre à l'équipe, à l'hôpital, en EHPAD ou à domicile. L'expérience peut être salariée, bénévole ou d'aidant.",
        },
        {
          titre: "Livret 1 : la recevabilité",
          texte:
            "Vous décrivez vos expériences, et le certificateur vérifie qu'elles correspondent au métier. Il ne juge pas encore vos compétences. Pour le DEAS, le certificateur est le ministère chargé de la Santé.",
          lien: { href: "/blog/recevabilite-vae-guide-complet", label: "Ce que vérifie la recevabilité" },
        },
        {
          titre: "Livret 2 : votre dossier",
          texte:
            "Vous racontez, à la première personne, des situations réelles de votre travail, choisies pour couvrir les cinq blocs du diplôme. France VAE compte en moyenne 4 à 6 mois de rédaction, à raison de 2 à 4 heures par semaine.",
          lien: { href: "/blog/livret-2-vae-guide-complet", label: "Remplir le livret 2" },
        },
        {
          titre: "Le jury",
          texte:
            "Le jury lit votre dossier, puis vous reçoit en entretien. Il peut valider tout le diplôme, une partie des blocs, ou refuser. Un bloc validé reste acquis : il ne vous reste alors que les autres à compléter. Pour exercer comme aide-soignant, il faut le diplôme complet, donc les cinq blocs, et l'attestation de formation aux gestes et soins d'urgence de niveau 2 (AFGSU 2).",
          lien: { href: "/blog/jury-vae-entretien-deroule-frais", label: "Comment se passe le jury" },
        },
      ],
      agentsPublics:
        "Vous êtes agent public (hôpital, collectivité, État) ? C'est le même diplôme, mais la démarche passe par le service RH de votre employeur : France VAE n'est pas encore ouvert aux agents publics. Le financement dépend aussi de votre employeur. On regarde votre cas pendant la visio.",
      sources: [
        { label: "Service-Public.fr, fiche VAE", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2401" },
        { label: "France VAE, rédiger son dossier", url: "https://vae.gouv.fr/savoir-plus/articles/rediger-dossier-validation/" },
        { label: "France compétences, fiche RNCP40692 (DEAS)", url: "https://www.francecompetences.fr/recherche/rncp/40692/" },
      ],
    },
    faq: [
      {
        question: "Peut-on vraiment obtenir le DEAS par la VAE ?",
        reponse:
          "Oui. La voie « par expérience » est officiellement ouverte sur la fiche du diplôme d'État d'aide-soignant au Répertoire national des certifications professionnelles. C'est une voie d'accès à part entière, au même titre que la formation en institut ou l'apprentissage.",
      },
      {
        question: "Quel est le niveau du DEAS ?",
        reponse:
          "Le DEAS est un diplôme d'État de niveau 4, équivalent au baccalauréat. Il est délivré par le ministère chargé de la Santé.",
      },
      {
        question: "Le diplôme obtenu par VAE est-il le même qu'en formation ?",
        reponse:
          "Oui. C'est le même diplôme d'État, avec les mêmes droits et les mêmes possibilités d'exercice. La voie d'obtention n'est pas mentionnée sur le diplôme.",
      },
      {
        question: "Quelle expérience faut-il pour viser le DEAS en VAE ?",
        reponse:
          "Aucune durée minimale n'est exigée : il n'est plus nécessaire de justifier d'un an d'expérience. Votre expérience, salariée, bénévole ou d'aidant, doit avoir un rapport direct avec le métier d'aide-soignant : aider des personnes pour la toilette, les repas et les déplacements, surveiller leur état et le transmettre, à l'hôpital, en EHPAD ou à domicile par exemple. Si vous n'avez jamais réalisé ces gestes auprès de personnes, la VAE n'est pas la bonne voie.",
      },
      {
        question: "Je suis ASH ou auxiliaire de vie : puis-je viser le DEAS ?",
        reponse:
          "Oui, si votre travail vous amène réellement à aider des personnes dans les gestes du quotidien et à participer aux soins avec l'équipe. Ce sont les activités que vous avez exercées qui comptent, pas l'intitulé de votre poste. Si votre poste se limite à l'entretien des locaux, la VAE DEAS n'est pas la bonne voie. On fait le point avec vous pendant la visio.",
      },
      {
        question: "Sur quel référentiel le jury évalue-t-il le DEAS ?",
        reponse:
          "Sur le référentiel fixé par l'arrêté du 10 juin 2021 : cinq blocs de compétences (accompagnement et soins de la personne, état clinique et soins adaptés, information des personnes et des collègues, entretien des lieux et du matériel, travail en équipe et transmissions). Pendant la visio, on regarde avec vous ce que votre expérience couvre déjà.",
      },
      {
        question: "Faut-il l'AFGSU pour obtenir le DEAS ?",
        reponse:
          "Oui. L'attestation de formation aux gestes et soins d'urgence de niveau 2 (AFGSU 2) est obligatoire pour obtenir le diplôme. Si vous ne l'avez pas encore, vous devrez la passer avant que le diplôme vous soit remis. On regarde ce point avec vous dès la visio.",
      },
      {
        question: "Peut-on valider seulement une partie du DEAS ?",
        reponse:
          "Oui. Le jury peut valider le diplôme entier ou seulement certains blocs. Un bloc validé reste acquis, et vous complétez ensuite les blocs manquants. En revanche, pour exercer comme aide-soignant, il faut le diplôme complet. Notre accompagnement continue quelle que soit la décision du jury.",
      },
      {
        question: "Faut-il arrêter de travailler pendant la VAE ?",
        reponse:
          "Non. L'accompagnement se fait à distance, en visio, avec des séances organisées autour de votre emploi du temps. C'est d'ailleurs votre activité en cours qui alimente votre dossier.",
      },
    ],
    ctaTitre: "Prêt·e à savoir si vous êtes éligible au DEAS ?",
  },

  // Ajouté le 05/10/2026. Contenu vérifié sur la fiche France Compétences
  // RNCP41748 (niveau 6, enregistrée du 01/09/2026 au 31/08/2031, 4 blocs de
  // compétences, voie « par expérience » ouverte). Les intitulés des blocs sont
  // recopiés mot pour mot de la fiche. Aucun chiffre ni témoignage inventé.
  "assistant-service-social": {
    slug: "assistant-service-social",
    sigle: "DEASS",
    nomComplet: "Diplôme d'État d'Assistant de Service Social",
    niveau: "Niveau 6 (Bac+3)",
    metaTitle: "VAE Assistant de Service Social (DEASS) | VAESocial",
    metaDescription:
      "Obtenez le diplôme d'État d'assistant de service social (DEASS) par la VAE grâce à votre expérience d'accompagnement social. Diagnostic gratuit en 4 questions.",
    heroSuffixe: "au DEASS",
    photoMetier: { base: "/photos/vae-deass-photo", alt: "Un entretien individuel entre une professionnelle et une personne accompagnée", credit: "Vitaly Gariev" },
    heroIntro:
      "Intervenant social en CCAS, hôpital, association ou mission locale, avec ou sans diplôme du travail social : en 4 questions, vous savez si votre parcours est recevable, et ce qu'il faut pour aller jusqu'au jury.",
    heroParagraphe:
      "Le DEASS est un diplôme d'État de niveau 6 (Bac+3) qui atteste de la capacité à concevoir et conduire un accompagnement social favorisant l'insertion et l'amélioration des conditions de vie des personnes, à soutenir leur autodétermination et à travailler avec les partenaires du territoire. La validation des acquis de l'expérience est une voie d'accès officielle à ce diplôme : votre pratique de terrain peut être valorisée dans un dossier, sans reprendre une formation complète.",
    publicIntro:
      "Vous accompagnez déjà des personnes ou des familles dans leurs démarches et leurs difficultés sociales, sans avoir le diplôme d'État ? Votre expérience peut être recevable pour une VAE DEASS.",
    publicConcerne: [
      {
        titre: "Vous accompagnez l'accès aux droits",
        texte:
          "Accueil et orientation du public, instruction de demandes d'aide, accompagnement dans les démarches de logement, de budget, de santé ou de famille : c'est le cœur de l'accompagnement social évalué par le référentiel.",
      },
      {
        titre: "Vous travaillez en collectivité ou en organisme social",
        texte:
          "Conseil départemental, CCAS, mairie, mission locale, organisme de sécurité sociale : ces structures emploient des assistants de service social, et votre pratique de terrain peut être valorisée dans le dossier.",
      },
      {
        titre: "Vous exercez en structure sociale, médico-sociale ou à l'hôpital",
        texte:
          "Hébergement, établissement médico-social, EHPAD, hôpital : si vous y assurez un accompagnement social des personnes sans avoir le titre d'assistant de service social, la VAE reconnaît votre expérience.",
      },
    ],
    publicChips: [["Accès aux droits", "Logement", "Budget", "Santé"], ["Conseil départemental", "CCAS", "Mairie", "Mission locale"], ["Hébergement", "EHPAD", "Hôpital"]],
    debouchesIntro:
      "Le DEASS ouvre l'accès au métier d'assistant de service social, exercé dans le champ de l'action sociale et médico-sociale, chez des employeurs très variés :",
    debouches: [
      {
        icon: "🏛️",
        texte:
          "Collectivités : conseil départemental, centres d'action sociale (CCAS) et communes — accompagner les habitants dans leurs démarches et leurs difficultés du quotidien.",
      },
      {
        icon: "🏥",
        texte:
          "Hôpitaux et établissements médico-sociaux, dont les EHPAD — accompagner les patients, les résidents et leurs proches dans leurs droits et leur projet.",
      },
      {
        icon: "🤝",
        texte:
          "Missions locales et organismes de sécurité sociale — soutenir l'insertion et l'accès aux droits des jeunes et des assurés.",
      },
      {
        icon: "🏫",
        texte:
          "Écoles et entreprises — accompagner des élèves, des familles ou des salariés au sein d'un établissement scolaire ou d'une entreprise.",
      },
    ],
    debouchesConclusion:
      "🌟 Un seul diplôme d'État pour exercer en collectivité, à l'hôpital, en structure médico-sociale ou en entreprise.",
    noteReferentiel:
      "Le diplôme d'assistant de service social dispose d'un nouveau référentiel de compétences depuis le 1er septembre 2026 (quatre blocs de compétences). Les modalités exactes du dépôt de votre dossier dépendent du certificateur : nous vérifions avec vous la procédure qui s'applique à votre situation avant tout engagement.",
    nouveauReferentiel: true,
    // Intitulés des quatre blocs : site d'une école (IDS Normandie) et fiche RNCP41748 relevés le 21/10/2026 ;
    // n° RNCP relevé sur un répertoire tiers, page France Compétences non ouverte. Pistes/exemples = conseil de méthode.
    referentiel: {
      titre: "Votre expérience couvre‑t‑elle les quatre blocs du DEASS ?",
      intro:
        "Le nouveau référentiel du DEASS (arrêté du 6 octobre 2025) compte quatre blocs de compétences. Les jurys de VAE l'appliquent à partir de septembre 2027 ; avant, ils évaluent encore sur l'ancien référentiel. Pour chaque bloc, voici l'intitulé officiel, le type de situation de votre parcours qui le prouve, et des exemples concrets. Vous n'avez pas besoin de tout cocher aujourd'hui : c'est ce qu'on regarde ensemble pendant la visio.",
      conclusion:
        "Vous vous reconnaissez dans deux ou trois blocs, pas dans les quatre ? C'est fréquent. Pendant la visio, votre accompagnatrice reprend votre expérience bloc par bloc, vous dit si elle suffit pour le DEASS, et ce qu'il faudrait compléter le cas échéant.",
      blocs: [
        {
          intitule:
            "Concevoir et conduire un accompagnement social global favorisant l'insertion sociale et l'amélioration des conditions de vie",
          piste:
            "Une situation où vous avez conduit un accompagnement de bout en bout : analyse de la demande, évaluation, plan d'action, suivi.",
          exemples:
            "Un accès aux droits ou un accompagnement budgétaire mené jusqu'au bout ; une évaluation de situation qui a débouché sur un plan d'action ; un parcours vers le logement ou l'emploi que vous avez coordonné.",
        },
        {
          intitule:
            "Favoriser et soutenir l'autodétermination des individus et des collectifs dans un but d'émancipation",
          piste:
            "Une situation où la personne accompagnée a participé aux décisions qui la concernent.",
          exemples:
            "Un projet construit avec la personne, en éclairant ses options plutôt qu'en décidant pour elle ; un groupe ou une action collective que vous avez animé ; une démarche que l'usager a menée lui-même avec votre appui.",
        },
        {
          intitule:
            "S'inscrire dans une dynamique partenariale et territoriale en lien avec la mise en œuvre des politiques de cohésion sociale",
          piste:
            "Une situation de travail avec des partenaires extérieurs à votre service : CAF, santé, bailleurs, justice, associations, collectivité.",
          exemples:
            "Une synthèse ou une instance partenariale à laquelle vous avez pris part ; une orientation concertée avec un bailleur, un hôpital ou une association ; un partenariat que vous avez mis en place ou fait vivre.",
        },
        {
          intitule: "S'inscrire dans un contexte professionnel du travail social",
          piste:
            "Une situation qui montre votre place dans l'institution et le recul que vous prenez sur votre pratique.",
          exemples:
            "Votre rôle dans le projet de service ; l'accueil et le suivi d'un stagiaire ; un écrit professionnel (évaluation sociale, rapport) ; une analyse de pratique ou une supervision dont vous avez tiré des changements concrets.",
        },
      ],
      sourceLabel: "Fiche RNCP41748 du DEASS, France Compétences",
      sourceUrl: "https://www.francecompetences.fr/recherche/rncp/41748/",
    },
    faq: [
      {
        question: "Peut-on obtenir le DEASS par la VAE ?",
        reponse:
          "Oui. La voie « par expérience » est ouverte sur la fiche du diplôme d'État d'assistant de service social au Répertoire national des certifications professionnelles. Le jury réunit notamment un enseignant-chercheur, des représentants de l'État, des formateurs et des professionnels de terrain, employeurs comme salariés.",
      },
      {
        question: "Quel est le niveau du DEASS ?",
        reponse:
          "Le DEASS est un diplôme d'État de niveau 6, équivalent à une licence (Bac+3). Obtenu par la VAE, c'est le même diplôme que par la formation initiale, avec les mêmes droits.",
      },
      {
        question: "Quelle expérience faut-il pour viser le DEASS en VAE ?",
        reponse:
          "Depuis la réforme de janvier 2024, aucune durée minimale n'est exigée. Ce qui compte, c'est que votre expérience — professionnelle, bénévole ou en tant qu'aidant — corresponde aux missions d'accompagnement social évaluées dans le référentiel du diplôme. C'est précisément ce que le diagnostic gratuit vérifie.",
      },
      {
        question: "Quels sont les blocs de compétences du DEASS ?",
        reponse:
          "Le référentiel comporte quatre blocs : concevoir et conduire un accompagnement social favorisant l'insertion sociale et l'amélioration des conditions de vie ; favoriser et soutenir l'autodétermination des individus et des collectifs dans un but d'émancipation ; s'inscrire dans une dynamique partenariale et territoriale en lien avec la mise en œuvre des politiques de cohésion sociale ; s'inscrire dans un contexte professionnel du travail social.",
      },
      {
        question: "Faut-il arrêter de travailler pendant la VAE ?",
        reponse:
          "Non. L'accompagnement se fait à distance, en visio, avec des séances organisées autour de votre emploi du temps. C'est d'ailleurs votre activité en cours qui alimente votre dossier.",
      },
    ],
    ctaTitre: "Prêt·e à savoir si vous êtes éligible au DEASS ?",
  },

  // Ajouté le 05/10/2026. Contenu vérifié sur la fiche France Compétences
  // RNCP36836 (niveau 6, parcours depuis le 01/09/2022, enregistrement jusqu'au
  // 31/08/2027, 4 blocs de compétences, emplois et secteurs listés sur la fiche).
  // Les intitulés des blocs sont recopiés de la fiche. Aucun chiffre ni
  // témoignage inventé. Le niveau est affiché « Niveau 6 » sans équivalence en
  // « Bac+ » : les sources consultées divergeaient (Bac+3 / Bac+4).
  caferuis: {
    slug: "caferuis",
    sigle: "CAFERUIS",
    nomComplet:
      "Certificat d'aptitude aux fonctions d'encadrement et de responsable d'unité d'intervention sociale",
    niveau: "Niveau 6",
    metaTitle: "VAE CAFERUIS : cadre en intervention sociale | VAESocial",
    metaDescription:
      "Obtenez le CAFERUIS par la VAE grâce à votre expérience d'encadrement dans le social ou le médico-social. Diagnostic gratuit en 4 questions.",
    heroSuffixe: "au CAFERUIS",
    photoMetier: { base: "/photos/vae-caferuis-photo", alt: "Une réunion d'équipe autour d'une table", credit: "CoWomen" },
    heroIntro:
      "Chef de service, coordinateur ou responsable d'unité faisant fonction en établissement social ou médico-social : en 4 questions, vous savez si votre parcours est recevable, et ce qu'il faut pour aller jusqu'au jury.",
    heroParagraphe:
      "Le CAFERUIS est un certificat de niveau 6 qui atteste de la capacité à piloter l'activité d'une unité d'intervention sociale, à manager une équipe, à gérer les volets administratif, logistique et budgétaire, et à contribuer au projet de l'établissement ou du service. Par la VAE, votre expérience de coordination ou d'encadrement — chef de service, responsable d'unité ou « faisant fonction » — peut être valorisée dans un dossier, sans reprendre une formation complète.",
    publicIntro:
      "Vous coordonnez déjà une équipe ou une unité dans le secteur social ou médico-social, avec ou sans le titre ? Votre expérience peut être recevable pour une VAE CAFERUIS.",
    publicConcerne: [
      {
        titre: "Vous êtes éducateur ou moniteur-éducateur et vous coordonnez l'équipe",
        texte:
          "Référent, coordinateur ou responsable d'équipe en plus de votre mission éducative : vous exercez déjà une partie des missions d'encadrement évaluées par le jury.",
      },
      {
        titre: "Vous faites fonction de chef de service",
        texte:
          "Vous pilotez une unité, organisez les plannings et suivez le budget sans avoir le certificat : la VAE reconnaît cette pratique de terrain.",
      },
      {
        titre: "Vous êtes adjoint de direction ou responsable de pôle",
        texte:
          "Vous managez des équipes et contribuez au projet de l'établissement : votre expérience peut être valorisée dans les quatre blocs du certificat.",
      },
    ],
    publicChips: [["Référent", "Coordinateur", "Responsable d'équipe"], ["Chef de service", "Plannings", "Budget"], ["Adjoint de direction", "Responsable de pôle"]],
    debouchesIntro:
      "Le CAFERUIS ouvre des postes d'encadrement dans l'action sociale et médico-sociale, comme ceux-ci :",
    debouches: [
      {
        icon: "🧭",
        texte:
          "Chef de service ou responsable d'unité — piloter l'activité d'une équipe au quotidien, dans un établissement ou un service.",
      },
      {
        icon: "🧩",
        texte:
          "Responsable de service éducatif ou social, cadre socio-éducatif — faire le lien entre la direction, les équipes et les personnes accompagnées.",
      },
      {
        icon: "🏢",
        texte:
          "Responsable de pôle ou adjoint de direction — contribuer au projet d'établissement et coordonner plusieurs unités.",
      },
      {
        icon: "🌍",
        texte:
          "Tous les champs de l'action sociale : protection de l'enfance, inclusion sociale, insertion professionnelle, handicap, hébergement et grand âge.",
      },
    ],
    debouchesConclusion:
      "🌟 Un seul certificat de niveau 6, valable dans tous les champs de l'action sociale et médico-sociale.",
    noteReferentiel:
      "Comme pour tout diplôme du travail social, les modalités du parcours VAE (recevabilité, calendrier de dépôt) sont fixées par le certificateur et peuvent évoluer : nous vérifions avec vous les conditions exactes qui s'appliquent à votre dossier avant tout engagement.",
    faq: [
      {
        question: "Peut-on obtenir le CAFERUIS par la VAE ?",
        reponse:
          "Oui. La voie « par expérience » est ouverte sur la fiche du CAFERUIS au Répertoire national des certifications professionnelles. Le préfet de région, ou son représentant, préside le jury, composé notamment de formateurs en travail social, de représentants de l'État et des collectivités et de professionnels de l'encadrement.",
      },
      {
        question: "Quel est le niveau du CAFERUIS ?",
        reponse:
          "Le CAFERUIS est enregistré au niveau 6 du Répertoire national des certifications professionnelles. Il atteste de compétences d'encadrement et de responsable d'unité d'intervention sociale.",
      },
      {
        question: "Quelle expérience faut-il pour viser le CAFERUIS en VAE ?",
        reponse:
          "Il faut justifier d'une expérience dans le secteur social, médico-social, éducatif, de la santé ou de l'économie sociale, et aucune durée minimale n'est exigée depuis la réforme de janvier 2024. Le jury évalue ensuite vos missions de pilotage, de management, de gestion et de contribution au projet d'établissement : ce sont elles qui comptent dans votre dossier.",
      },
      {
        question: "Quels sont les blocs de compétences du CAFERUIS ?",
        reponse:
          "Le référentiel comporte quatre blocs : piloter l'activité d'une unité d'intervention sociale ; manager et gérer les ressources humaines d'une unité d'intervention sociale ; gérer les volets administratif, logistique et budgétaire d'une unité d'intervention ; contribuer au projet d'établissement ou de service.",
      },
      {
        question: "Faut-il arrêter de travailler pendant la VAE ?",
        reponse:
          "Non. L'accompagnement se fait à distance, en visio, avec des séances organisées autour de votre emploi du temps. C'est d'ailleurs votre activité en cours qui alimente votre dossier.",
      },
    ],
    ctaTitre: "Prêt·e à savoir si vous êtes éligible au CAFERUIS ?",
  },

  // Ajouté le 13/10/2026. Faits repris de deux sources officielles : la fiche
  // RNCP41746 de France Compétences (niveau 6, quatre blocs, voies d'accès, jury,
  // parcours certifiants à partir du 01/09/2026, remplace la fiche RNCP37677) et la
  // fiche métier « Éducateur technique spécialisé » du ministère des Solidarités
  // (missions, lieux d'exercice, 180 ECTS). Rien d'autre : aucun chiffre de
  // salaire, de délai ou d'insertion propre au DEETS n'a été trouvé, donc aucun
  // n'est affiché.
  "educateur-technique-specialise": {
    slug: "educateur-technique-specialise",
    sigle: "DEETS",
    nomComplet: "Diplôme d'État d'Éducateur Technique Spécialisé",
    niveau: "Niveau 6 (grade licence)",
    metaTitle: "VAE éducateur technique spécialisé (DEETS) | VAESocial",
    metaDescription:
      "Obtenez le DEETS (éducateur technique spécialisé) par la VAE grâce à votre expérience en atelier, ESAT, IME ou chantier d'insertion. Diagnostic gratuit.",
    heroSuffixe: "au DEETS",
    photoMetier: { base: "/photos/vae-deets-photo", alt: "Un travail du bois en atelier", credit: "Craft Kitties" },
    heroIntro:
      "Moniteur d'atelier ou encadrant technique en ESAT, entreprise adaptée, IME ou chantier d'insertion : en 4 questions, vous savez si votre parcours est recevable, et ce qu'il faut pour aller jusqu'au jury.",
    heroParagraphe:
      "Le DEETS est un diplôme d'État de niveau 6 (grade licence). L'éducateur technique spécialisé élabore des parcours d'insertion, met en œuvre des actions de formation professionnelle et assure l'encadrement technique d'activités professionnelles, au sein d'une équipe pluriprofessionnelle. Par la VAE, votre pratique de terrain — en ESAT, IME, entreprise adaptée ou chantier d'insertion — peut être valorisée dans un dossier, sans reprendre une formation complète.",
    publicIntro:
      "Vous transmettez déjà un savoir-faire technique à des personnes que vous accompagnez, avec ou sans le diplôme ? Votre expérience peut être recevable pour une VAE DEETS.",
    publicConcerne: [
      {
        titre: "Vous encadrez un atelier ou une activité de travail",
        texte:
          "En ESAT, en entreprise adaptée ou en atelier, vous organisez le travail, transmettez les gestes du métier et aidez chacun à tenir son rythme : c'est le cœur des missions évaluées par le jury.",
      },
      {
        titre: "Vous accompagnez des parcours d'insertion",
        texte:
          "Chantier d'insertion, IME, ITEP : vous évaluez les compétences de chaque personne, construisez avec elle un parcours d'apprentissage et l'accompagnez vers un emploi ou une formation.",
      },
      {
        titre: "Vous venez d'un métier technique et vous exercez sans le diplôme",
        texte:
          "Cuisine, espaces verts, menuiserie, entretien... vous avez un métier de base et vous encadrez aujourd'hui des personnes en atelier : votre double expérience, technique et éducative, est exactement ce que le diplôme reconnaît.",
      },
    ],
    publicChips: [["ESAT", "Entreprise adaptée", "Atelier"], ["Chantier d'insertion", "IME", "ITEP"], ["Métier de base", "Cuisine", "Espaces verts"]],
    debouchesIntro:
      "Le DEETS ouvre des postes d'encadrement technique et d'accompagnement éducatif dans le secteur public ou privé non lucratif, notamment :",
    debouches: [
      {
        icon: "🛠️",
        texte:
          "Travail adapté : ESAT, entreprise adaptée, atelier — encadrer l'activité de production d'une structure et accompagner chaque travailleur dans ses apprentissages et son parcours.",
      },
      {
        icon: "🌱",
        texte:
          "Handicap et jeunesse : IME, ITEP, centre éducatif fermé — transmettre un premier apprentissage professionnel à des enfants et des adolescents, en lien avec l'équipe éducative.",
      },
      {
        icon: "🧱",
        texte:
          "Insertion professionnelle : chantier d'insertion, atelier d'insertion — accompagner des personnes éloignées de l'emploi vers un poste ou une formation.",
      },
      {
        icon: "🤝",
        texte:
          "Autres structures : foyer de vie, entreprise, collectivité — des fonctions qui s'appuient sur les mêmes compétences : encadrer, évaluer, construire des parcours.",
      },
    ],
    debouchesConclusion:
      "🌟 Un diplôme de niveau 6 qui reconnaît à la fois votre savoir-faire technique et votre posture éducative.",
    noteReferentiel:
      "Le DEETS a un nouveau référentiel (fiche RNCP41746) dont les parcours certifiants débutent le 1er septembre 2026. Les modalités du parcours VAE (recevabilité, calendrier de dépôt) sont fixées par le certificateur et peuvent évoluer : nous vérifions avec vous les conditions exactes qui s'appliquent à votre dossier avant tout engagement.",
    nouveauReferentiel: true,
    referentiel: {
      titre: "Les quatre blocs de compétences du DEETS",
      intro:
        "Le référentiel du DEETS (fiche RNCP41746) s'organise en quatre blocs. Voici leurs intitulés officiels, et le type de situation professionnelle à repérer dans votre parcours pour chacun.",
      blocs: [
        {
          intitule:
            "Concevoir et conduire un accompagnement éducatif et technique spécialisé dans une visée d'insertion professionnelle",
          piste:
            "Une situation où vous avez conçu une activité ou un parcours d'apprentissage au poste de travail, pas seulement appliqué un planning.",
        },
        {
          intitule:
            "Favoriser et soutenir l'autodétermination des individus et des collectifs dans un but d'émancipation",
          piste:
            "Une situation où la personne accompagnée a choisi ou construit avec vous son parcours de travail.",
        },
        {
          intitule:
            "S'inscrire dans une dynamique partenariale et territoriale en lien avec la mise en œuvre des politiques de cohésion sociale",
          piste:
            "Une situation de travail avec des partenaires extérieurs à votre équipe : entreprises, prescripteurs, famille, collectivité.",
        },
        {
          intitule: "S'inscrire dans un contexte professionnel du travail social",
          piste:
            "Une situation qui montre votre place dans l'institution et le recul que vous prenez sur votre pratique.",
        },
      ],
      sourceLabel: "Fiche RNCP41746 du DEETS, France Compétences",
      sourceUrl: "https://www.francecompetences.fr/recherche/rncp/41746/",
    },
    faq: [
      {
        question: "Peut-on obtenir le DEETS par la VAE ?",
        reponse:
          "Oui. La voie « par expérience » est ouverte sur la fiche du diplôme au Répertoire national des certifications professionnelles. Le jury est présidé par un enseignant-chercheur ; le préfet de région et le recteur d'académie, ou leurs représentants, en sont vice-présidents, et il compte des formateurs ainsi que des professionnels qualifiés, employeurs et salariés.",
      },
      {
        question: "Quel est le niveau du DEETS ?",
        reponse:
          "Le DEETS est un diplôme d'État de niveau 6 (grade licence), qui correspond à 180 crédits ECTS en formation. Obtenu par la VAE, c'est le même diplôme que par la formation.",
      },
      {
        question: "Quelle expérience faut-il pour viser le DEETS en VAE ?",
        reponse:
          "Depuis la réforme de janvier 2024, aucune durée minimale n'est exigée. Ce qui compte, c'est que votre expérience corresponde aux missions évaluées : encadrer des activités professionnelles, concevoir des parcours d'apprentissage et d'insertion, accompagner des personnes individuellement et en groupe.",
      },
      {
        question: "Quels sont les blocs de compétences du DEETS ?",
        reponse:
          "Le référentiel comporte quatre blocs : concevoir et conduire un accompagnement éducatif et technique spécialisé dans une visée d'insertion professionnelle ; favoriser et soutenir l'autodétermination des individus et des collectifs dans un but d'émancipation ; s'inscrire dans une dynamique partenariale et territoriale en lien avec la mise en œuvre des politiques de cohésion sociale ; s'inscrire dans un contexte professionnel du travail social.",
      },
      {
        question: "Quelle différence entre le DEETS et le DEES ?",
        reponse:
          "Les deux sont des diplômes d'État de niveau 6 du travail social. Le DEES est centré sur l'accompagnement éducatif ; le DEETS s'appuie en plus sur une activité professionnelle : l'éducateur technique spécialisé encadre des apprentissages, évalue les compétences et construit des parcours d'insertion. Si votre quotidien est un atelier ou une production, c'est plutôt le DEETS. Nous vous aidons à trancher lors du premier échange.",
      },
      {
        question: "Faut-il arrêter de travailler pendant la VAE ?",
        reponse:
          "Non. L'accompagnement se fait à distance, en visio, avec des séances organisées autour de votre emploi du temps. C'est d'ailleurs votre activité en cours qui alimente votre dossier.",
      },
    ],
    ctaTitre: "Prêt·e à savoir si vous êtes éligible au DEETS ?",
  },
};

// Page métier /vae-aesh (23/11/2026, demande d'Arthur : « du full public »). Les AESH sont
// des agents contractuels de l'Éducation nationale (près de 140 000) ; le diplôme visé par
// la VAE est le DEAES. Faits vérifiés le 23/11/2026 :
// - fiche France compétences RNCP42423 (DEAES, active jusqu'au 31/08/2027) : 5 blocs
//   (intitulés recopiés ci-dessous), voie « par expérience » ouverte, emplois accessibles
//   « Accompagnant éducatif et social, aide médico-psychologique, auxiliaire de vie sociale,
//   AESH », certificateur : ministère chargé de la solidarité ;
// - arrêté du 30 août 2021 : fusion des trois spécialités de 2016 (dont « éducation
//   inclusive et vie ordinaire »).
// Pas de prix affiché (même règle que /deaes). Même formulaire, diplôme préréglé DEAES.
export const PAGE_AESH: DiplomeData = {
  ...DIPLOMES_DATA.deaes,
  path: "/vae-aesh",
  h1: { metier: "AESH" },
  financementPublic: true,
  metaTitle: "VAE AESH : obtenir le DEAES par l'expérience | VAESocial",
  metaDescription:
    "Vous êtes AESH ? Votre accompagnement d'élèves en situation de handicap peut valoir le DEAES par la VAE. Les 5 blocs, les étapes, le jury. Visio gratuite.",
  heroIntro:
    "AESH en école, en collège, en lycée ou en ULIS : en 4 questions, vous savez si votre expérience auprès des élèves peut valoir le DEAES, et ce qu'il faut pour aller jusqu'au jury.",
  heroParagraphe:
    "Le DEAES est le diplôme d'État qui correspond à votre métier : la fiche officielle du diplôme cite les AESH parmi les emplois auxquels il donne accès. Niveau 3, cinq blocs de compétences, une seule version depuis 2021. Par la VAE, votre expérience d'accompagnement des élèves peut suffire à le valider, sans reprendre une formation.",
  publicIntro:
    "Vous accompagnez des élèves en situation de handicap, avec ou sans diplôme ? Votre expérience peut être recevable pour une VAE DEAES.",
  publicConcerne: [
    {
      titre: "Vous êtes AESH individuel ou mutualisé",
      texte:
        "Vous aidez un ou plusieurs élèves dans leurs déplacements, leurs repas, leur installation et l'accès aux apprentissages : c'est l'accompagnement au quotidien évalué par le DEAES.",
    },
    {
      titre: "Vous êtes AESH collectif, en ULIS",
      texte:
        "Vous travaillez avec l'enseignant de l'ULIS auprès d'un groupe d'élèves : le travail en équipe et les transmissions font partie des cinq blocs du diplôme.",
    },
    {
      titre: "Vous avez été recruté sans diplôme",
      texte:
        "Beaucoup d'AESH sont recrutés sur leur expérience ou leur baccalauréat. La VAE permet d'obtenir le diplôme d'État du métier que vous exercez déjà.",
    },
  ],
  publicChips: [["AESH", "Repas", "Apprentissages"], ["ULIS", "Enseignant", "Équipe"], ["Sans diplôme", "Baccalauréat", "Diplôme d'État"]],
  debouchesIntro:
    "Le DEAES est reconnu à l'école comme en établissement — vous pouvez rester AESH, ou changer de cadre :",
  debouches: [
    {
      icon: "🎒",
      texte:
        "École, collège, lycée — continuer comme AESH, avec le diplôme d'État du métier.",
    },
    {
      icon: "🧩",
      texte:
        "Établissements pour enfants ou adultes en situation de handicap : IME, foyers — le même accompagnement, dans une autre équipe.",
    },
    {
      icon: "🌇",
      texte:
        "EHPAD et établissements pour personnes âgées — l'accompagnement des gestes du quotidien.",
    },
    {
      icon: "🏠",
      texte:
        "Aide à domicile — accompagner une personne chez elle, comme auxiliaire de vie.",
    },
  ],
  debouchesConclusion:
    "La fiche officielle du DEAES cite quatre emplois : accompagnant éducatif et social, aide médico-psychologique, auxiliaire de vie sociale et AESH.",
  noteReferentiel: undefined,
  photoMetier: { base: "/photos/vae-aesh-photo", alt: "Une accompagnante aux côtés d'un élève, en classe", credit: "Ahmadreza Rezaie" },
  referentiel: {
    titre: "Votre expérience d'AESH couvre‑t‑elle les cinq blocs du DEAES ?",
    intro:
      "Le DEAES (arrêté du 30 août 2021) compte cinq blocs de compétences. Pour chaque bloc, voici l'intitulé officiel et ce qui, dans votre travail d'AESH, peut le montrer. Vous n'avez pas besoin de tout cocher aujourd'hui : c'est ce qu'on regarde ensemble pendant la visio.",
    conclusion:
      "Le DEAES ne porte pas que sur l'école : les deux premiers blocs parlent aussi des gestes du quotidien (repas, hygiène, déplacements). Si votre travail d'AESH n'en comporte pas, une autre expérience (garde d'enfant, aide à un proche, domicile) peut compléter. On regarde votre cas bloc par bloc pendant la visio.",
    blocs: [
      {
        intitule: "Accompagnement de la personne dans les actes essentiels de la vie quotidienne",
        piste: "Une situation où vous avez aidé un élève dans un geste du quotidien, en le laissant faire ce qu'il peut faire seul.",
        exemples:
          "L'aide au repas à la cantine, aux toilettes, à l'habillage ; l'installation en classe ; un déplacement dans l'établissement ou pendant une sortie.",
      },
      {
        intitule:
          "Accompagnement de la personne dans les actes de la vie quotidienne dans le respect de cette personne et des règles d'hygiène et de sécurité",
        piste: "Une situation où vous avez protégé l'intimité, la sécurité ou la santé d'un élève.",
        exemples:
          "Un change fait avec discrétion ; une crise ou une chute que vous avez gérée ; un protocole (PAI, traitement, allergie) que vous appliquez.",
      },
      {
        intitule: "Accompagnement à la vie sociale et relationnelle de la personne",
        piste: "Une situation où vous avez aidé un élève à trouver sa place parmi les autres.",
        exemples:
          "La récréation, un travail de groupe, une sortie scolaire ; un conflit que vous avez apaisé ; un élève que vous avez aidé à communiquer.",
      },
      {
        intitule: "Positionnement en tant que travailleur social dans son contexte d'intervention",
        piste: "Une situation où vous avez su ce qui relevait de votre rôle, et ce qui ne l'était pas.",
        exemples:
          "Ce que vous faites ou ne faites pas à la place de l'élève ; vos échanges avec la famille dans le cadre fixé par l'école ; le projet personnalisé de scolarisation (PPS) qui guide votre travail.",
      },
      {
        intitule:
          "Travail en équipe pluri-professionnelle, gestion des risques et traitement des informations liées à l'accompagnement de la personne",
        piste: "Une situation de travail avec l'équipe : ce que vous observez, notez et transmettez.",
        exemples:
          "Vos échanges avec l'enseignant ; une équipe de suivi de la scolarisation (ESS) où vous avez apporté vos observations ; le lien avec les soignants ou les éducateurs qui suivent l'élève.",
      },
    ],
    sourceLabel: "Arrêté du 30 août 2021, fiche RNCP42423 (France compétences)",
    sourceUrl: "https://www.francecompetences.fr/recherche/rncp/42423/",
  },
  enPratique: {
    titre: "La VAE DEAES pour les AESH, en pratique",
    etapes: [
      {
        titre: "Qui peut se lancer",
        texte:
          "Il n'y a plus de durée minimale d'expérience. Ce qui compte, c'est le lien direct entre ce que vous faites et le métier d'accompagnant éducatif et social : aider une personne en situation de handicap dans son quotidien, ses relations et ses activités. C'est le cœur du travail d'AESH.",
      },
      {
        titre: "Livret 1 : la recevabilité",
        texte:
          "Vous décrivez vos expériences, et le certificateur vérifie qu'elles correspondent au métier. Il ne juge pas encore vos compétences.",
        lien: { href: "/blog/recevabilite-vae-guide-complet", label: "Ce que vérifie la recevabilité" },
      },
      {
        titre: "Livret 2 : votre dossier",
        texte:
          "Vous racontez, à la première personne, des situations réelles de votre travail avec les élèves, choisies pour couvrir les cinq blocs du diplôme. France VAE compte en moyenne 4 à 6 mois de rédaction, à raison de 2 à 4 heures par semaine.",
        lien: { href: "/blog/livret-2-vae-guide-complet", label: "Remplir le livret 2" },
      },
      {
        titre: "Le jury",
        texte:
          "Le jury lit votre dossier, puis vous reçoit en entretien. Il peut valider tout le diplôme, une partie des blocs, ou refuser. Un bloc validé reste acquis : il ne vous reste alors que les autres à compléter.",
        lien: { href: "/blog/jury-vae-entretien-deroule-frais", label: "Comment se passe le jury" },
      },
    ],
    agentsPublics:
      "Comme AESH, vous êtes agent public, contractuel de l'Éducation nationale. C'est le même diplôme, mais la démarche et le financement passent par votre employeur. On regarde votre cas pendant la visio.",
    sources: [
      { label: "France compétences, fiche RNCP42423 (DEAES)", url: "https://www.francecompetences.fr/recherche/rncp/42423/" },
      { label: "Service-Public.fr, fiche VAE", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2401" },
      { label: "France VAE, rédiger son dossier", url: "https://vae.gouv.fr/savoir-plus/articles/rediger-dossier-validation/" },
    ],
  },
  faq: [
    {
      question: "Un AESH peut-il obtenir le DEAES par la VAE ?",
      reponse:
        "Oui. La voie « par expérience » est ouverte sur la fiche officielle du DEAES, et cette fiche cite les AESH parmi les emplois auxquels le diplôme donne accès. Votre expérience auprès des élèves est donc directement en lien avec le diplôme.",
    },
    {
      question: "Existe-t-il encore un DEAES « éducation inclusive » ?",
      reponse:
        "Non. La spécialité « éducation inclusive et vie ordinaire » de 2016 a été fusionnée avec les deux autres par l'arrêté du 30 août 2021. Il n'y a plus qu'un DEAES, en cinq blocs de compétences, valable à l'école comme en établissement.",
    },
    {
      question: "Quelle expérience faut-il ?",
      reponse:
        "Aucune durée minimale n'est exigée. Votre expérience doit avoir un rapport direct avec le métier : accompagner une personne en situation de handicap dans les gestes du quotidien, ses relations et ses activités. Si vous n'avez jamais accompagné quelqu'un au quotidien, la VAE n'est pas la bonne voie.",
    },
    {
      question: "Je suis contractuel, pas fonctionnaire : est-ce que ça change quelque chose ?",
      reponse:
        "Non pour le diplôme : c'est le même DEAES. La démarche et son financement passent par votre employeur, l'Éducation nationale. On regarde votre situation pendant la visio.",
    },
    {
      question: "Peut-on valider seulement une partie du DEAES ?",
      reponse:
        "Oui. Le jury peut valider le diplôme entier ou seulement certains blocs. Un bloc validé reste acquis, et vous complétez ensuite les blocs manquants. Notre accompagnement continue quelle que soit la décision du jury.",
    },
    {
      question: "Faut-il arrêter de travailler pendant la VAE ?",
      reponse:
        "Non. L'accompagnement se fait à distance, en visio, avec des séances organisées autour de votre emploi du temps. C'est votre travail auprès des élèves qui alimente votre dossier.",
    },
  ],
  ctaTitre: "AESH : prêt·e à savoir si votre expérience peut valoir le DEAES ?",
};
