/**
 * Équipe de la FATEC.
 * - Direction : liste transmise par la FATEC (décembre 2026), titres repris du prospectus 10-2025.
 *   Transmise au format administratif (NOM POSTNOM Prénom), elle est écrite ici dans l'ordre d'usage
 *   « Prénom Nom Postnom », comme le reste du site : une même personne doit s'écrire partout de la même façon.
 *   Titres abrégés partout : Rév., Rév. Dr, Past.
 * - Conseil d'administration et corps professoral : prospectus FATEC 10-2025, pages 7 et 8.
 * Étape 3 : ces listes seront gérées depuis l'admin.
 */

type T = { fr: string; en: string };

export type Person = { name: string; role: T };

export const leadership: Person[] = [
  { name: 'Rév. Dr Paul Mbunga Mpindi, PhD', role: { fr: 'Doyen', en: 'Dean' } },
  { name: 'Rév. Rubens Simbi Lufuankenda', role: { fr: 'Vice-doyen', en: 'Vice-Dean' } },
  { name: 'Dago Kinanga Mpindi', role: { fr: 'Administrateur', en: 'Administrator' } },
  { name: 'Rév. Mimie Lutangu Mpindi', role: { fr: 'Directrice du personnel', en: 'Director of Personnel' } },
  { name: 'Past. Guylain Luyindula Emmanuel', role: { fr: 'Directeur académique', en: 'Academic Director' } },
  { name: 'Rév. Vincent Mobhe Lemwam', role: { fr: 'Aumônier général', en: 'Chaplain General' } },
  { name: 'Past. Lopez Nsamu Mavutukidi', role: { fr: 'Appariteur', en: 'Registrar (Appariteur)' } },
  { name: 'Rabbi Masinda Lukombo', role: { fr: 'Informatique', en: 'IT' } },
  {
    name: 'Sophie Vinda Luzayadio',
    role: { fr: 'Directrice de l’École des Mamans Pasteurs', en: 'Director of the School for Pastors’ Wives' }
  }
];

export const board: Person[] = [
  { name: 'Rév. Dr Paul Mbunga Mpindi, PhD', role: { fr: 'Président fondateur', en: 'Founding President' } },
  { name: 'Rév. Karis Mpindi', role: { fr: 'Vice-président', en: 'Vice-President' } },
  { name: 'Mélanie Nzingu Mvila', role: { fr: 'Secrétaire', en: 'Secretary' } },
  { name: 'Rév. Mimie Lutangu Mpindi', role: { fr: 'Trésorière', en: 'Treasurer' } },
  { name: 'Dago Kinanga Mpindi', role: { fr: 'Membre', en: 'Member' } },
  { name: 'Honorine Ndembo', role: { fr: 'Membre', en: 'Member' } }
];

/** Corps professoral par département. Les docteurs (PhD) sont comptés pour le chiffre affiché sur le site. */
export const faculty: { department: T; members: string[] }[] = [
  {
    department: { fr: 'Ancien Testament', en: 'Old Testament' },
    members: [
      'Rév. Dr Paul Mbunga Mpindi, PhD',
      'Rév. Dr Faustin Alipanazanga, PhD',
      'Past. Guylain Luyindula Emmanuel',
      'Rév. Mimie Lutangu Mpindi'
    ]
  },
  {
    department: { fr: 'Nouveau Testament', en: 'New Testament' },
    members: ['Rév. Dr Élie Sikamosi, PhD', 'Rév. Dr Jonathan Dyanda, PhD', 'Rév. Vincent Mobhe Lemwam', 'Past. Lopez Nsamu Mavutukidi']
  },
  {
    department: { fr: 'Théologie systématique', en: 'Systematic Theology' },
    members: [
      'Rév. Dr Ngoma Nzita, PhD',
      'Rév. Dr Charles Bafinamene, PhD',
      'Rév. Dr Futi Luemba, PhD',
      'Rév. Karis Mpindi'
    ]
  },
  {
    department: { fr: 'Théologie pratique', en: 'Practical Theology' },
    members: ['Rév. Dr Kupenza Makelele, PhD']
  },
  {
    department: { fr: 'Missiologie', en: 'Missiology' },
    members: ['Rév. Dr Yakasongo, PhD', 'Rév. Dr Yves Mulume, PhD', 'Rév. Biteke Mayimona', 'Rév. Taty Tsika']
  },
  {
    department: { fr: 'Théologie historique', en: 'Historical Theology' },
    members: ['Rév. Dr Sébastien Kuarunga, PhD']
  },
  {
    department: { fr: 'Patristique', en: 'Patristics' },
    members: ['Rév. Dr Staline Ndondoboni, PhD']
  },
  {
    department: { fr: 'Année préparatoire', en: 'Preparatory year' },
    members: ['Past. Guylain Luyindula Emmanuel', 'Rév. Vincent Mobhe Lemwam', 'Past. Lopez Nsamu Mavutukidi']
  }
];

/** Nombre de docteurs (PhD) distincts dans le corps professoral. */
export const doctorsCount = new Set(faculty.flatMap((d) => d.members.filter((m) => m.endsWith('PhD')))).size;

/**
 * Témoignages d'anciens étudiants (accueil). La section n'apparaît que s'il y en a au moins un :
 * uniquement de vrais témoignages, avec l'accord de la personne.
 * Exemple : { quote: { fr: '…', en: '…' }, name: 'Prénom Nom', role: { fr: 'Pasteur · Licence 2022', en: 'Pastor · Bachelor’s 2022' } }
 */
export const testimonials: { quote: T; name: string; role: T }[] = [];

/**
 * Photos de la vie académique (cérémonies, enseignements), transmises par la FATEC.
 * Ordre et `wide` choisis pour remplir la galerie sans trou : 2 portraits (2 rangées), 1 paysage large (2 colonnes), 2 paysages.
 */
export const lifePhotos: { src: string; width: number; height: number; wide?: boolean }[] = [
  { src: '/images/vie/vie-2.jpg', width: 614, height: 920 },
  { src: '/images/vie/vie-1.jpg', width: 901, height: 601, wide: true },
  { src: '/images/vie/vie-4.jpg', width: 597, height: 895 },
  { src: '/images/vie/vie-3.jpg', width: 920, height: 614 },
  { src: '/images/vie/vie-5.jpg', width: 920, height: 614 }
];
