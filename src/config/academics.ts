/**
 * Offre de formation et admissions de la FATEC.
 * Sources : formulaire d'inscription officiel 2026-2027, prospectus FATEC 10-2025, affiches d'inscription.
 * Étape 3 : ces données passeront en base de données et seront gérées depuis l'admin.
 */

type T = { fr: string; en: string };

export const academicYear = '2026-2027';

/** Formulaire d'inscription actuel (Google Forms), en attendant le formulaire en ligne du site (étape 4). */
export const applicationFormUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSfn8vf3uNv6Z3Y5r-KfxnTCoahcUSlAoVS6dO9SECF7kDMBFg/viewform';

/** Prospectus téléchargeable (pages structures et programmes des cours du prospectus 10-2025). */
export const prospectusPdf = '/docs/fatec-prospectus-programmes.pdf';

/** Frais d'inscription + formulaire, non remboursables, payés au campus lors du dépôt (inchangés sur les affiches 2024 et 2025). */
export const applicationFeeUsd = 10;

export const studyModes: { id: string; icon: string; label: T }[] = [
  { id: 'onsite', icon: 'ph-buildings', label: { fr: 'En présentiel', en: 'On campus' } },
  { id: 'online', icon: 'ph-laptop', label: { fr: 'En ligne', en: 'Online' } }
];

// Source : Prospectus FATEC 10-2025 (pages 9 à 28) et dépliant officiel.
const master7: T[] = [
  { fr: 'Ancien Testament', en: 'Old Testament' },
  { fr: 'Nouveau Testament', en: 'New Testament' },
  { fr: 'Théologie systématique', en: 'Systematic Theology' },
  { fr: 'Théologie philosophique', en: 'Philosophical Theology' },
  { fr: 'Théologie historique', en: 'Historical Theology' },
  { fr: 'Théologie pratique', en: 'Practical Theology' },
  { fr: 'Missiologie', en: 'Missiology' }
];

const phd7: T[] = [
  { fr: 'Ancien Testament', en: 'Old Testament' },
  { fr: 'Nouveau Testament', en: 'New Testament' },
  { fr: 'Théologie systématique', en: 'Systematic Theology' },
  { fr: 'Théologie historique (Histoire et Patristique)', en: 'Historical Theology (History and Patristics)' },
  { fr: 'Théologie pratique', en: 'Practical Theology' },
  { fr: 'Missiologie', en: 'Missiology' },
  { fr: 'Théologie philosophique', en: 'Philosophical Theology' }
];

/** Libellé de la liste attachée au programme (messages ProgramsPage.<clé>). */
export type ListKind = 'specializations' | 'options' | 'tracks' | 'languages';

export type Program = {
  id: string;
  icon: string;
  /** lmd : cursus Licence-Master-Doctorat ; special : programmes spéciaux et écoles */
  group: 'lmd' | 'special';
  level: T;
  name: T;
  /** Durée du cursus */
  duration?: T;
  /** Organisation particulière (modules, années de recherche…) */
  format?: T;
  description: T;
  admission: T[];
  list?: { kind: ListKind; items: T[] };
  /** Également proposé en ligne (affiche 2025-2026 : « Licence en ligne », « bientôt Master en ligne »). */
  online?: boolean;
};

export const programs: Program[] = [
  {
    id: 'propedeutique',
    icon: 'ph-book-open',
    group: 'lmd',
    level: { fr: 'Année préparatoire', en: 'Preparatory year' },
    name: { fr: 'Propédeutique', en: 'Preparatory year (Propédeutique)' },
    duration: { fr: '1 an', en: '1 year' },
    description: {
      fr: 'Pour ne pas fermer la porte aux pasteurs sans diplôme d’État ni baccalauréat : une année de remise à niveau (français, philosophie, logique, méthode de recherche, anglais, informatique, psychologie, pédagogie) avant la Licence.',
      en: 'So that pastors without a state diploma or baccalaureate are not turned away: a foundation year (French, philosophy, logic, research methods, English, computing, psychology, pedagogy) before the Bachelor’s.'
    },
    admission: [
      {
        fr: 'Candidats sans diplôme d’État ni baccalauréat',
        en: 'Applicants without a state diploma or baccalaureate'
      }
    ]
  },
  {
    id: 'licence',
    icon: 'ph-graduation-cap',
    group: 'lmd',
    level: { fr: 'Premier cycle', en: 'Undergraduate' },
    name: { fr: 'Licence en théologie', en: 'Bachelor of Theology (Licence)' },
    duration: { fr: '3 ans', en: '3 years' },
    online: true,
    description: {
      fr: 'Le socle biblique, théologique et pastoral : Ancien et Nouveau Testament, hébreu et grec bibliques, théologie systématique, historique, philosophique et pratique, missiologie. Monographie de fin de cycle.',
      en: 'The biblical, theological and pastoral foundation: Old and New Testament, biblical Hebrew and Greek, systematic, historical, philosophical and practical theology, missiology. Final-year dissertation.'
    },
    admission: [
      {
        fr: 'Ouverte premièrement aux pasteurs titulaires d’un diplôme d’État, d’un baccalauréat ou d’un équivalent',
        en: 'Open primarily to pastors holding a state diploma, a baccalaureate or an equivalent'
      },
      {
        fr: 'Sinon : suivre d’abord l’année propédeutique',
        en: 'Otherwise: complete the preparatory year first'
      }
    ]
  },
  {
    id: 'master',
    icon: 'ph-books',
    group: 'lmd',
    level: { fr: 'Deuxième cycle', en: 'Graduate' },
    name: { fr: 'Master en théologie', en: 'Master of Theology' },
    duration: { fr: '2 ans', en: '2 years' },
    description: {
      fr: 'Un diplôme de maîtrise : une première année de tronc commun, puis une deuxième année dans l’une des 7 spécialisations, couronnée par un mémoire.',
      en: 'A master’s degree: a first year of core courses, then a second year in one of 7 specializations, completed by a thesis.'
    },
    admission: [{ fr: 'Être titulaire d’une Licence en théologie', en: 'Hold a Bachelor’s degree in theology' }],
    list: { kind: 'specializations', items: master7 }
  },
  {
    id: 'dmin',
    icon: 'ph-chalkboard-teacher',
    group: 'lmd',
    level: { fr: 'Troisième cycle', en: 'Doctoral' },
    name: { fr: 'Doctorat en Ministères (DMin)', en: 'Doctor of Ministry (DMin)' },
    duration: { fr: '3 ans', en: '3 years' },
    format: {
      fr: '2 années de cours magistraux, puis 1 année de recherche et de thèse',
      en: '2 years of lectures, then 1 year of research and dissertation'
    },
    description: {
      fr: 'Former des « docteurs » de l’église locale : des spécialistes de la formation, du développement et de l’expansion du corps de Christ, face aux défis de l’église d’aujourd’hui.',
      en: 'Training “doctors” of the local church: specialists in the training, growth and expansion of the body of Christ, facing the challenges of today’s church.'
    },
    admission: [
      {
        fr: 'Être titulaire d’un Master en théologie ou d’un Master en Fondamentaux Bibliques et Théologiques (VIP/MFBT)',
        en: 'Hold a Master of Theology or a Master in Biblical and Theological Foundations (VIP/MFBT)'
      }
    ],
    list: {
      kind: 'options',
      items: [
        { fr: 'Mariage et famille chrétienne', en: 'Christian marriage and family' },
        { fr: 'Leadership et administration de l’église', en: 'Church leadership and administration' },
        { fr: 'Conflits et réconciliation', en: 'Conflict and reconciliation' }
      ]
    }
  },
  {
    id: 'phd',
    icon: 'ph-scroll',
    group: 'lmd',
    level: { fr: 'Troisième cycle', en: 'Doctoral' },
    name: { fr: 'Doctorat en Théologie (PhD)', en: 'Doctor of Philosophy in Theology (PhD)' },
    duration: { fr: '4 ans', en: '4 years' },
    format: {
      fr: '2 années de cours magistraux, puis 2 années de recherche et de thèse',
      en: '2 years of lectures, then 2 years of research and dissertation'
    },
    description: {
      fr: 'Le doctorat d’enseignement : il forme les professeurs et chercheurs de demain, dans l’une des 7 spécialisations.',
      en: 'The teaching doctorate: it trains tomorrow’s professors and researchers, in one of 7 specializations.'
    },
    admission: [
      {
        fr: 'Être titulaire d’un Master en théologie et avoir suivi les langues bibliques (hébreu et grec)',
        en: 'Hold a Master of Theology and have studied the biblical languages (Hebrew and Greek)'
      }
    ],
    list: { kind: 'specializations', items: phd7 }
  },
  {
    id: 'vip',
    icon: 'ph-star',
    group: 'special',
    level: { fr: 'Programme spécial', en: 'Special program' },
    name: {
      fr: 'VIP Masters en Fondamentaux Bibliques et Théologiques (VIP/MFBT)',
      en: 'VIP Master in Biblical and Theological Foundations (VIP/MFBT)'
    },
    duration: { fr: '2 ans', en: '2 years' },
    format: {
      fr: 'Chaque année : 2 à 3 mois de séminaires intensifs, puis 6 mois de recherches et devoirs à domicile',
      en: 'Each year: 2 to 3 months of intensive seminars, then 6 months of research and assignments at home'
    },
    description: {
      fr: 'Pour les pasteurs influents, bâtisseurs d’églises, de communautés ou de ministères, qui manquent de temps pour se former sans abandonner l’œuvre que le Seigneur leur a confiée. Un mémoire final prépare au Doctorat en Ministères (DMin).',
      en: 'For influential pastors who build churches, denominations or ministries and lack the time to train without leaving the work the Lord entrusted to them. A final thesis prepares for the Doctor of Ministry (DMin).'
    },
    admission: [
      {
        fr: 'Être un serviteur ou une servante de Dieu influent, ayant fait ses preuves dans le ministère',
        en: 'Be an influential servant of God with a proven track record in ministry'
      },
      {
        fr: 'Avoir au moins un diplôme d’État ou un baccalauréat, ou suivre la propédeutique',
        en: 'Hold at least a state diploma or baccalaureate, or take the preparatory year'
      },
      {
        fr: 'Frais annuels payables en deux tranches (début et milieu d’année)',
        en: 'Annual fees payable in two instalments (start and middle of the year)'
      }
    ]
  },
  {
    id: 'isletb',
    icon: 'ph-translate',
    group: 'special',
    level: { fr: 'Institut', en: 'Institute' },
    name: {
      fr: 'Institut Supérieur des Langues, d’Exégèse et de Traduction Bibliques (ISLETB)',
      en: 'Higher Institute of Biblical Languages, Exegesis and Translation (ISLETB)'
    },
    duration: { fr: '3 ans', en: '3 years' },
    description: {
      fr: 'Approfondir l’hébreu, l’araméen et le grec bibliques pour former les professeurs, exégètes et traducteurs de la Bible dont l’Afrique a besoin, pour une lecture érudite, orthodoxe et pastorale des Écritures.',
      en: 'Advanced biblical Hebrew, Aramaic and Greek, to train the Bible teachers, exegetes and translators Africa needs, for a scholarly, orthodox and pastoral reading of Scripture.'
    },
    admission: [
      {
        fr: 'Avoir suivi et réussi tous les cours d’hébreu et de grec bibliques de la Licence ou du Master en théologie',
        en: 'Have taken and passed all biblical Hebrew and Greek courses of a Bachelor’s or Master’s in theology'
      }
    ],
    list: {
      kind: 'tracks',
      items: [
        { fr: 'Ancien Testament', en: 'Old Testament' },
        { fr: 'Nouveau Testament', en: 'New Testament' },
        { fr: 'Traduction biblique', en: 'Bible translation' }
      ]
    }
  },
  {
    id: 'empk',
    icon: 'ph-users-three',
    group: 'special',
    level: { fr: 'École', en: 'School' },
    name: {
      fr: 'École des Mamans Pasteurs de Kinshasa (EMPK)',
      en: 'School for Pastors’ Wives of Kinshasa (EMPK)'
    },
    duration: { fr: '3 ans', en: '3 years' },
    description: {
      fr: 'Pour les épouses de pasteurs : connaissances bibliques (1re année), théologiques et pastorales (2e année), vie et ministère pastoral (3e année), avec aussi couture, cuisine, informatique et artisanat. Sanctionnée par un diplôme.',
      en: 'For pastors’ wives: biblical knowledge (year 1), theological and pastoral knowledge (year 2), pastoral life and ministry (year 3), plus sewing, cooking, computing and crafts. Leads to a diploma.'
    },
    admission: [
      {
        fr: 'Être épouse de pasteur en fonction, ou en formation dans une institution théologique',
        en: 'Be the wife of a serving pastor, or of a pastor in theological training'
      },
      { fr: 'Savoir lire et écrire en français', en: 'Be able to read and write French' },
      {
        fr: 'Formation payante, pour une somme modique fixée par l’école',
        en: 'A modest fee, set by the school'
      }
    ]
  }
];

/** Pièces à joindre au dossier (required = obligatoire dans le formulaire officiel). */
export const requiredDocuments: { label: T; required?: boolean; note?: T }[] = [
  { label: { fr: 'Photo au format passeport', en: 'Passport-size photo' }, required: true },
  {
    label: { fr: 'Bref témoignage de conversion à Jésus-Christ', en: 'Short testimony of conversion to Jesus Christ' },
    required: true
  },
  {
    label: { fr: 'Preuve de paiement des frais de dossier', en: 'Proof of payment of the application fee' },
    required: true
  },
  { label: { fr: 'Photocopie des diplômes', en: 'Copies of diplomas' } },
  { label: { fr: 'Certificat médical', en: 'Medical certificate' } },
  { label: { fr: 'Recommandation de l’église', en: 'Church recommendation letter' } },
  { label: { fr: 'Attestation de ressources financières', en: 'Proof of financial resources' } },
  {
    label: { fr: 'Attestation de mariage', en: 'Marriage certificate' },
    note: { fr: 'candidats et candidates mariés', en: 'married applicants' }
  },
  {
    // Formulation neutre : la FATEC forme « serviteurs et servantes » (le formulaire officiel dit « l'épouse »).
    label: {
      fr: 'Bref témoignage de conversion du conjoint ou de la conjointe',
      en: 'Short conversion testimony of the spouse'
    },
    note: { fr: 'candidats et candidates mariés', en: 'married applicants' }
  }
];

/** Confession de foi de la FATEC (texte officiel ; l'anglais est une traduction à faire valider). */
export const confessionOfFaith: { text: T; ref: T }[] = [
  {
    text: {
      fr: 'Dieu est Un en essence, mais Trois en Personnes : Père – Fils – Saint-Esprit.',
      en: 'God is One in essence, but Three in Persons: Father – Son – Holy Spirit.'
    },
    ref: { fr: 'Matthieu 28 : 19', en: 'Matthew 28:19' }
  },
  {
    text: {
      fr: 'La Bible est la Parole infaillible de Dieu, et représente la volonté absolue de Dieu en matière de vie, de foi et de conduite.',
      en: 'The Bible is the infallible Word of God and represents God’s absolute will in matters of life, faith and conduct.'
    },
    ref: { fr: '2 Timothée 3 : 16-17', en: '2 Timothy 3:16-17' }
  },
  {
    text: {
      fr: 'L’humanité a été créée bonne par Dieu, mais elle est tombée dans le péché par sa désobéissance et sa rébellion contre Dieu.',
      en: 'Humanity was created good by God, but fell into sin through its disobedience and rebellion against God.'
    },
    ref: { fr: 'Genèse 2-3', en: 'Genesis 2–3' }
  },
  {
    text: {
      fr: 'Jésus est Emmanuel, Dieu avec nous : Il est devenu homme, et est venu sur la terre pour nous sauver du péché. Il est le seul chemin, la seule vérité, et la seule vie qui nous amène au Père.',
      en: 'Jesus is Emmanuel, God with us: He became man and came to earth to save us from sin. He is the only way, the only truth and the only life that leads us to the Father.'
    },
    ref: { fr: 'Jean 14 : 6', en: 'John 14:6' }
  },
  {
    text: {
      fr: 'Le Saint-Esprit est Dieu en nous : Il nous dynamise afin que nous puissions vivre et témoigner avec onction et puissance, de Christ dans le monde.',
      en: 'The Holy Spirit is God in us: He empowers us so that we may live and bear witness to Christ in the world with anointing and power.'
    },
    ref: { fr: 'Actes 1 : 4, 8', en: 'Acts 1:4, 8' }
  },
  {
    text: {
      fr: 'La mission première de l’Église consiste à prêcher la Bonne Nouvelle et à gagner les âmes perdues pour le Seigneur Jésus-Christ.',
      en: 'The primary mission of the Church is to preach the Good News and to win lost souls for the Lord Jesus Christ.'
    },
    ref: { fr: 'Matthieu 28 : 16-20', en: 'Matthew 28:16-20' }
  },
  {
    text: {
      fr: 'La vie de sanctification, d’obéissance, et de service à Dieu, sous la puissance de sa grâce, est indispensable pour confirmer l’œuvre salvatrice du Christ en nous.',
      en: 'A life of sanctification, obedience and service to God, under the power of His grace, is essential to confirm Christ’s saving work in us.'
    },
    ref: { fr: 'Matthieu 7 : 16, 20', en: 'Matthew 7:16, 20' }
  },
  {
    text: {
      fr: 'Il y aura un jugement dernier, à la fin des temps. Nous qui croyons au Seigneur Jésus-Christ vivrons éternellement avec Dieu. Ceux qui n’auront pas cru au Seigneur Jésus-Christ pendant leur vie terrestre vivront éternellement sous la punition divine dans l’enfer.',
      en: 'There will be a last judgment at the end of time. We who believe in the Lord Jesus Christ will live eternally with God. Those who have not believed in the Lord Jesus Christ during their earthly life will live eternally under divine punishment in hell.'
    },
    ref: { fr: 'Apocalypse 20 : 11-14', en: 'Revelation 20:11-14' }
  }
];
