import { asset } from './paths';

/**
 * Informations de la faculté (source : brochure officielle FATEC).
 * À terme, elles seront modifiables depuis l'admin.
 */
export const siteConfig = {
  shortName: 'FATEC',
  name: {
    fr: 'Faculté de Théologie Évangélique du Congo',
    en: 'Evangelical Faculty of Theology of Congo'
  },
  logo: {
    color: asset('/images/logo-fatec.png'), // fond clair
    white: asset('/images/logo-fatec-white.png'), // fond sombre (admin, pied de page, bandeau)
    width: 369,
    height: 397
  },
  // Photo extraite de l'affiche des inscriptions 2024-2025 (basse résolution).
  // TODO : remplacer par une vraie photo du campus en haute résolution (format paysage, 1600 px de large minimum).
  // Image d'aperçu des liens partagés (1200 × 630). Recomposée depuis le logo et les couleurs du site.
  shareImage: { src: asset('/images/og-fatec.jpg') },
  campusPhoto:{ src: asset('/images/campus.jpg'), width: 442, height: 146 },
  founder: {
    name: 'Rév. Dr Paul Mbunga Mpindi, PhD', // même écriture que dans config/people.ts
    // Photo détourée de la page de garde du prospectus 10-2025 (haute définition). Il est aussi le Doyen.
    photo: asset('/images/fondateur.jpg')
  },
  address: {
    street: 'Boulevard Triomphal 8, 9, 10, Kasa-Vubu',
    // Repère indiqué sur l'affiche officielle des inscriptions 2025-2026
    landmark: { fr: 'en diagonale du Palais du Peuple', en: 'diagonally across from the Palais du Peuple' },
    city: 'Kinshasa',
    country: { fr: 'République Démocratique du Congo', en: 'Democratic Republic of the Congo' },
    mapsUrl: 'https://maps.google.com/?q=Boulevard+Triomphal+Kasa-Vubu+Kinshasa'
  },
  phone: '+243 811 711 189',
  // Numéro WhatsApp au format international, chiffres seulement (lien wa.me).
  // TODO : confirmer avec la FATEC que ce numéro est bien sur WhatsApp. Mettre '' pour masquer le bouton.
  whatsapp: '243811711189',
  // TODO : passer à une adresse @fatecrdc.org dès qu'elle existe (plus crédible qu'une adresse Gmail).
  email: 'fatecrdc@gmail.com',
  website: 'https://www.fatecrdc.org'
} as const;

type T = { fr: string; en: string };

/**
 * Informations prévues par la maquette de l'accueil (décembre 2026) mais pas encore transmises par la FATEC.
 * Tant qu'une valeur est vide, le bloc correspondant n'est pas affiché : aucun texte provisoire en ligne.
 */
export const pendingInfo: {
  /** Citation du fondateur sur la vision de la FATEC (une ou deux phrases). */
  founderQuote: T | null;
  /** Courte biographie du fondateur : parcours, diplômes, année de fondation. */
  founderBio: T | null;
  /** Horaires du secrétariat, ex. { fr: 'Lun–Ven, 8h–18h', en: 'Mon–Fri, 8am–6pm' }. */
  officeHours: T | null;
  /** Date limite de dépôt des dossiers, ex. { fr: '15/09/2026', en: 'September 15, 2026' }. */
  applicationDeadline: T | null;
  /** Numéros de don Mobile Money, ex. { name: 'M-Pesa', number: '+243 81 000 0000' }. */
  mobileMoney: { name: string; number: string }[];
} = {
  founderQuote: null,
  founderBio: null,
  officeHours: null,
  applicationDeadline: null,
  mobileMoney: []
};

/**
 * Adresse publique du site (origine seule, sans le préfixe basePath, déjà inclus dans les chemins).
 * GitHub Pages : fournie au build par NEXT_PUBLIC_SITE_URL (voir .github/workflows/deploy.yml).
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.website;

/** Lien WhatsApp avec un message pré-rempli, ou null si aucun numéro n'est configuré. */
export function whatsappUrl(message?: string): string | null {
  const number: string = siteConfig.whatsapp;
  if (!number) return null;
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}
