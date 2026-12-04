'use client';

import { useId, useState } from 'react';

/**
 * Détail d'une formation (modalités, spécialisations, conditions d'admission).
 *
 * Sur téléphone (sous 768 px), le détail est replié derrière un bouton : sans cela, la page
 * Formations dépasse 8 000 px de haut. À partir de 768 px, le bouton est masqué et le détail
 * toujours visible (règles dans public.scss, section « Formations : détail repliable »).
 *
 * Le repli passe par `grid-template-rows: 0fr → 1fr` : la hauteur s'anime sans la mesurer en JS.
 */
export default function ProgramDetails({
  showLabel,
  hideLabel,
  children
}: {
  showLabel: string;
  hideLabel: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <>
      <div id={id} className={`program-details${open ? ' is-open' : ''}`}>
        <div className="program-details-inner">{children}</div>
      </div>
      <button type="button" className="program-details-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {open ? hideLabel : showLabel}
        <i className="ph ph-caret-down" aria-hidden="true" />
      </button>
    </>
  );
}
