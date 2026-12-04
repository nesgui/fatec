import { notFound } from 'next/navigation';

/**
 * Toute adresse inconnue sous /fr ou /en arrive ici et affiche ../not-found.tsx,
 * dans la mise en page du site (en-tête, pied de page, langue).
 * Sans cette route, Next affiche sa page 404 par défaut : blanche, en anglais, sans menu.
 */

// Cette route ne rend jamais de page (elle lève notFound()) : on l'exclut de la validation « navigation instantanée »
// de Cache Components, comme Next le fait pour sa propre route /_not-found.
// Export statique : Cache Components y est désactivé, et le workflow GitHub Pages retire donc cette ligne.
export const instant = false;

// Export statique (GitHub Pages) : une seule page est générée par langue, /fr/404/ et /en/404/.
// scripts/static-extras.mjs copie la version française en out/404.html, que GitHub Pages sert pour toute adresse inconnue.
export function generateStaticParams() {
  return [{ rest: ['404'] }];
}

export default function CatchAll() {
  notFound();
}
