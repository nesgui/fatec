import type { Metadata } from 'next';
import Image from 'next/image';
import { use } from 'react';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { PageHero } from '@/components/site/blocks';
import { siteConfig, whatsappUrl } from '@/config/site';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Pages' });
  return { title: t('contact') };
}

export default function ContactPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = useTranslations('ContactPage');
  const pages = useTranslations('Pages');
  const wa = whatsappUrl();

  const [address, ...channels] = [
    {
      icon: 'ph-map-pin',
      label: t('address'),
      content: (
        <>
          {siteConfig.address.street}, {siteConfig.address.city}
          <br />
          <span className="text-muted">{siteConfig.address.landmark[l]}</span>
          <br />
          {siteConfig.address.country[l]}
          <br />
          <a href={siteConfig.address.mapsUrl} target="_blank" rel="noopener noreferrer">
            {t('directions')} <i className="ph ph-arrow-up-right" aria-hidden="true" />
          </a>
        </>
      )
    },
    {
      icon: 'ph-phone',
      label: t('phone'),
      content: <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>{siteConfig.phone}</a>
    },
    {
      icon: 'ph-envelope-simple',
      label: t('email'),
      content: (
        <a href={`mailto:${siteConfig.email}`} className="text-break">
          {siteConfig.email}
        </a>
      )
    },
    // WhatsApp à la place du lien « site web », qui renvoyait vers ce même site.
    ...(wa
      ? [
          {
            icon: 'ph-whatsapp-logo',
            label: t('whatsapp'),
            content: (
              <a href={wa} target="_blank" rel="noopener noreferrer">
                {siteConfig.phone} <i className="ph ph-arrow-up-right" aria-hidden="true" />
              </a>
            )
          }
        ]
      : [])
  ];

  return (
    <>
      <PageHero title={pages('contact')} intro={t('intro')} />
      <section className="section">
        <div className="container">
          <div className="row g-4" data-reveal="stagger">
            {/* Adresse : la carte principale, avec la photo du campus pour reconnaître le bâtiment */}
            <div className="col-lg-6">
              <div className="feature-card contact-card contact-address">
                <Image
                  src={siteConfig.campusPhoto.src}
                  alt=""
                  width={siteConfig.campusPhoto.width}
                  height={siteConfig.campusPhoto.height}
                  sizes="(min-width: 992px) 50vw, 100vw"
                  className="contact-photo"
                />
                <div className="d-flex gap-3">
                  <span className="icon-chip" aria-hidden="true">
                    <i className={`ph ${address.icon}`} />
                  </span>
                  <div>
                    <h2 className="h4">{address.label}</h2>
                    <p className="mb-0">{address.content}</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Téléphone, e-mail, WhatsApp : lignes compactes, une par moyen de contact */}
            <div className="col-lg-6 d-grid gap-3 align-content-start">
              {channels.map((it) => (
                <div className="feature-card contact-card contact-row" key={it.label}>
                  <span className="icon-chip" aria-hidden="true">
                    <i className={`ph ${it.icon}`} />
                  </span>
                  <div className="min-width-0">
                    <h2 className="contact-label">{it.label}</h2>
                    <p className="mb-0">{it.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
