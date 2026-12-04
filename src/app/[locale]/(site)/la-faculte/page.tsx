import type { Metadata } from 'next';
import { use } from 'react';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import Image from 'next/image';

import { CampusBlock, FounderBlock, PageHero, PersonCard, ValuesList } from '@/components/site/blocks';
import { confessionOfFaith } from '@/config/academics';
import { asset } from '@/config/paths';
import { board, doctorsCount, faculty, leadership, lifePhotos } from '@/config/people';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'Pages' });
  return { title: t('about') };
}

export default function AboutPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = useTranslations('AboutPage');
  const pages = useTranslations('Pages');
  const common = useTranslations('Common');
  const home = useTranslations('Home');

  return (
    <>
      <PageHero title={pages('about')} intro={t('intro')} />

      {/* Mission + valeurs */}
      <section className="section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-start">
            <div className="col-lg-6">
              <h2 data-reveal="type" className="section-title">{t('missionTitle')}</h2>
              <p data-reveal="line" className="mission-text">{common('mission')}</p>
            </div>
            <div className="col-lg-6">
              <h2 data-reveal="type" className="values-title">{common('valuesTitle')}</h2>
              <p data-reveal className="lead-muted mb-4">{home('valuesText')}</p>
              <ValuesList />
            </div>
          </div>
        </div>
      </section>

      {/* Fondateur (TODO : ajouter son message et l'historique de la Faculté) */}
      <section className="section section-alt">
        <div className="container">
          <FounderBlock locale={l} eyebrow={home('founderEyebrow')} />
        </div>
      </section>

      {/* Équipe : direction, conseil d'administration, corps professoral */}
      <section className="section" id="equipe">
        <div className="container">
          <span data-reveal className="eyebrow">{t('teamEyebrow')}</span>
          <h2 data-reveal="type" className="section-title mb-4">{t('leadershipTitle')}</h2>
          <div className="row g-3" data-reveal="stagger">
            {leadership.map((p) => (
              <div className="col-sm-6 col-lg-4" key={p.name}>
                <PersonCard name={p.name} role={p.role[l]} />
              </div>
            ))}
          </div>

          <div className="row g-4 g-lg-5 mt-4">
            <div className="col-lg-4">
              <h3 data-reveal="type" className="team-subtitle">{t('boardTitle')}</h3>
              <ul className="team-list" data-reveal="stagger">
                {board.map((p) => (
                  <li key={p.name}>
                    <span className="team-role">{p.role[l]}</span>
                    {p.name}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-8">
              <h3 data-reveal="type" className="team-subtitle">{t('facultyTitle')}</h3>
              <p data-reveal className="lead-muted mb-3">{t('facultyText', { count: doctorsCount })}</p>
              <div className="row g-3" data-reveal="stagger">
                {faculty.map((d) => (
                  <div className="col-sm-6" key={d.department.fr}>
                    <div className="faculty-dept">
                      <h4>{d.department[l]}</h4>
                      <ul>
                        {d.members.map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vie académique : photos transmises par la FATEC */}
      <section className="section section-alt">
        <div className="container">
          <span data-reveal className="eyebrow">{t('lifeEyebrow')}</span>
          <h2 data-reveal="type" className="section-title">{t('lifeTitle')}</h2>
          <p data-reveal className="lead-muted mb-4">{t('lifeText')}</p>
          <div className="life-gallery" data-reveal="stagger">
            {lifePhotos.map((ph, i) => (
              <Image
                key={ph.src}
                src={asset(ph.src)}
                alt={t('photoAlt', { n: i + 1 })}
                width={ph.width}
                height={ph.height}
                sizes="(min-width: 992px) 33vw, (min-width: 576px) 50vw, 100vw"
                className={ph.height > ph.width ? 'is-portrait' : ph.wide ? 'is-wide' : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Campus */}
      <section className="section">
        <div className="container">
          <CampusBlock locale={l} title={t('campusTitle')} />
        </div>
      </section>

      {/* Confession de foi */}
      <section className="section section-alt" id="confession">
        <div className="container">
          <h2 data-reveal="type" className="section-title">{t('confessionTitle')}</h2>
          <p data-reveal className="lead-muted mb-4">{t('confessionIntro')}</p>
          <ol className="confession">
            {confessionOfFaith.map((c) => (
              <li key={c.ref.fr} data-reveal>
                <p className="mb-1">{c.text[l]}</p>
                <cite>{c.ref[l]}</cite>
              </li>
            ))}
          </ol>
          {t('translationNote') && <p className="text-muted small mt-3">{t('translationNote')}</p>}
        </div>
      </section>
    </>
  );
}
