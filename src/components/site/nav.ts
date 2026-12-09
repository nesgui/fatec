import type { AppPathname } from '@/i18n/routing';

// Liens du menu principal du site public (le libellé vient de messages/*.json > Nav).
// Ordre de la maquette : ce que cherche d'abord un futur étudiant, puis la Faculté, puis le soutien.
export const mainNav: { href: AppPathname; key: string }[] = [
  { href: '/formations', key: 'programs' },
  { href: '/admissions', key: 'admissions' },
  { href: '/la-faculte', key: 'about' },
  // « Actualités » sera ajouté ici quand les premières actualités seront publiées (étape 3) :
  // un lien vers une page vide nuit à la crédibilité du site.
  { href: '/soutenir', key: 'supportShort' },
  { href: '/contact', key: 'contact' }
];
