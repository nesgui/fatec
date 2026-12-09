import Image from 'next/image';
import { useTranslations } from 'next-intl';

import CurrentYear from './CurrentYear';
import { siteConfig, whatsappUrl } from '@/config/site';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

export default function SiteFooter({ locale }: { locale: Locale }) {
  const t = useTranslations('Footer');
  const nav = useTranslations('Nav');
  const common = useTranslations('Common');
  const wa = whatsappUrl();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-4">
            <Image src={siteConfig.logo.white} alt="" width={50} height={54} className="footer-logo" />
            <p className="footer-name">{siteConfig.name[locale]}</p>
            <p className="footer-values">
              {common('valueErudition')} · {common('valueOnction')} · {common('valueEfficacite')}
            </p>
          </div>

          <div className="col-6 col-md-4 col-lg-2 offset-lg-1">
            <h2>{t('explore')}</h2>
            <ul className="list-unstyled d-grid gap-2">
              <li>
                <Link href="/la-faculte">{nav('about')}</Link>
              </li>
              <li>
                <Link href="/formations">{nav('programs')}</Link>
              </li>
              <li>
                <Link href={{ pathname: '/la-faculte', hash: 'confession' }}>{t('confession')}</Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <h2>{t('study')}</h2>
            <ul className="list-unstyled d-grid gap-2">
              <li>
                <Link href="/admissions">{nav('admissions')}</Link>
              </li>
              <li>
                <Link href={{ pathname: '/formations', hash: 'licence' }}>{t('online')}</Link>
              </li>
              <li>
                <Link href="/soutenir">{nav('supportShort')}</Link>
              </li>
            </ul>
          </div>

          <div className="col-md-4 col-lg-3">
            <h2>{t('contactUs')}</h2>
            <address className="d-grid gap-2">
              <span>
                {siteConfig.address.street}, {siteConfig.address.city}
              </span>
              <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>{siteConfig.phone}</a>
              <a href={`mailto:${siteConfig.email}`} className="text-break">
                {siteConfig.email}
              </a>
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer">
                  {common('whatsappShort')}
                </a>
              )}
            </address>
          </div>
        </div>

        {/* Pas de lien public vers /admin : l'équipe y accède directement par l'URL. */}
        <div className="footer-bottom">
          © <CurrentYear /> {siteConfig.shortName} · {siteConfig.address.city}, {siteConfig.address.country[locale]}
        </div>
      </div>
    </footer>
  );
}
