import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

/** Page 404 du site public : garde l'en-tête et propose les pages que l'on cherche le plus. */
export default function NotFound() {
  const t = useTranslations('NotFound');
  const nav = useTranslations('Nav');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t('eyebrow')}</span>
          <h1>{t('title')}</h1>
          <p className="lead-muted mt-3 mb-0">{t('text')}</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <p className="mb-3">{t('suggestions')}</p>
          <div className="d-flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">
              <i className="ph ph-house me-1" aria-hidden="true" />
              {t('home')}
            </Link>
            <Link href="/formations" className="btn btn-outline-primary">
              {nav('programs')}
            </Link>
            <Link href="/admissions" className="btn btn-outline-primary">
              {nav('admissions')}
            </Link>
            <Link href="/contact" className="btn btn-outline-primary">
              {nav('contact')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
