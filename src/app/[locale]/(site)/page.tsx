import Image from 'next/image';
import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';

import { academicYear, applicationFeeUsd, applicationFormUrl, programs, type Program } from '@/config/academics';
import { asset } from '@/config/paths';
import { doctorsCount, faculty, lifePhotos, testimonials } from '@/config/people';
import { pendingInfo, siteConfig, whatsappUrl } from '@/config/site';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

/*
 * Accueil, d'après la maquette de décembre 2026 (dossier /maquette), en 9 sections :
 * 1 accroche + photo · 2 chiffres clés · 3 formations en parcours · 4 mission et valeurs ·
 * 5 preuve sociale (témoignages + photos) · 6 fondateur et enseignants · 7 inscription en 4 étapes ·
 * 8 campus et contact · 9 dons.
 * Les textes « à remplacer » de la maquette ne sont jamais affichés : vraies données (config/*) ou rien.
 */

const byId = (id: string) => programs.find((p) => p.id === id) as Program;

export default function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations('Home');
  const common = useTranslations('Common');
  const about = useTranslations('AboutPage');
  const l = locale as Locale;
  const { address, campusPhoto, founder } = siteConfig;
  const wa = whatsappUrl();
  const tel = `tel:${siteConfig.phone.replace(/\s/g, '')}`;

  // ---- Données dérivées de la config (aucun chiffre écrit en dur) ----
  const master = byId('master');
  const specCount = master.list?.items.length ?? 0;
  const stats = [
    { value: doctorsCount, label: t('statDoctors') },
    { value: 3, label: t('statCycles') },
    { value: specCount, label: t('statSpecs') },
    { value: 3, label: t('statLanguages') }
  ];

  const cycles = [
    { p: byId('licence'), step: 1, tags: [t('tagOnsite'), t('tagOnline')], text: t('sumLicence') },
    { p: master, step: 2, tags: [t('tagSpecs', { count: specCount })], text: t('sumMaster') },
    { p: byId('dmin'), step: 3, tags: [t('tagProfessional')], text: t('sumDmin') },
    { p: byId('phd'), step: 3, tags: [t('tagResearch')], text: t('sumPhd') }
  ];
  const isletb = byId('isletb');
  const empk = byId('empk');

  // Un docteur par département (hors fondateur, déjà mis en avant) : 4 visages du corps professoral
  const teachers = faculty
    .map((d) => ({ department: d.department[l], name: d.members.find((m) => m.endsWith('PhD') && m !== founder.name) }))
    .filter((x): x is { department: string; name: string } => Boolean(x.name))
    .slice(0, 4);

  const benefits = [
    { icon: 'ph-moon-stars', title: t('benefit1Title'), text: t('benefit1Text') },
    { icon: 'ph-graduation-cap', title: t('benefit2Title'), text: t('benefit2Text') },
    { icon: 'ph-map-pin', title: t('benefit3Title'), text: t('benefit3Text') }
  ];
  const values = [
    { letter: 'É', title: common('valueErudition'), sub: common('valueEruditionSub') },
    { letter: 'O', title: common('valueOnction'), sub: common('valueOnctionSub') },
    { letter: 'E', title: common('valueEfficacite'), sub: common('valueEfficaciteSub') }
  ];
  const steps = [1, 2, 3, 4].map((n) => ({
    n,
    title: t(`step${n}Title`),
    text: t(`step${n}Text`, { fee: applicationFeeUsd })
  }));

  // Galerie : une grande photo de groupe, quatre petites
  const [bigPhoto, ...smallPhotos] = [lifePhotos[1], lifePhotos[2], lifePhotos[3], lifePhotos[0], lifePhotos[4]];

  return (
    <>
      {/* 1. Accroche + photo du campus */}
      <section className="home-hero">
        <Image src={campusPhoto.src} alt="" fill priority sizes="100vw" className="home-hero-bg" />
        <div className="container position-relative">
          <div className="row">
            <div className="col-lg-9 offset-lg-2 col-xl-8">
              <p className="hero-badge">
                <span className="hero-badge-dot" aria-hidden="true" />
                {t('heroBadge', { year: academicYear })}
                {pendingInfo.applicationDeadline && (
                  <>
                    {' · '}
                    {t('heroDeadline', { date: pendingInfo.applicationDeadline[l] })}
                  </>
                )}
              </p>
              <h1>
                {t('heroTitle1')} <span className="hero-accent">{t('heroTitle2')}</span>
              </h1>
              <p className="hero-text">{t('heroText')}</p>
              <div className="hero-actions d-flex flex-wrap gap-3">
                <Link href="/admissions" className="btn btn-light btn-lg">
                  {t('heroCtaApply')} <i className="ph ph-arrow-right ms-1" aria-hidden="true" />
                </Link>
                <Link href="/formations" className="btn btn-outline-light btn-lg">
                  {t('heroCtaPrograms')}
                </Link>
              </div>
              <p className="hero-address">
                {t('heroAddress', { landmark: address.landmark[l] })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Chiffres clés */}
      <div className="stats-bar">
        <div className="container">
          <dl className="stats-card">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <dt className="stat-value">{s.value}</dt>
                <dd className="stat-label">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* 3. Formations, présentées comme un parcours */}
      <section className="section">
        <div className="container">
          <div className="row g-4 align-items-end mb-4 mb-lg-5">
            <div className="col-lg-9">
              <span data-reveal className="eyebrow">{t('programsEyebrow')}</span>
              <h2 data-reveal="type" className="section-title">{t('programsTitle')}</h2>
              <p data-reveal className="lead-muted mb-0">{t('programsLead')}</p>
            </div>
            <div className="col-lg-3 text-lg-end">
              <Link href="/formations" className="btn btn-outline-primary">
                {t('programsAll')} <i className="ph ph-arrow-right ms-1" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="row g-4 cycle-row program-scroller" data-reveal="stagger">
            {cycles.map(({ p, step, tags, text }) => (
              <div className="col-md-6 col-xl-3" key={p.id}>
                <Link href={{ pathname: '/formations', hash: p.id }} className="card-link">
                  <article className="feature-card cycle-card">
                    <span className="cycle-step" aria-hidden="true">
                      {step}
                    </span>
                    <span className="program-level">{p.level[l]}</span>
                    <h3>{p.name[l]}</h3>
                    <ul className="chip-list">
                      {p.duration && <li>{p.duration[l]}</li>}
                      {tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <p>{text}</p>
                    <span className="more-link">
                      {t('learnMore')} <i className="ph ph-arrow-right" aria-hidden="true" />
                    </span>
                  </article>
                </Link>
              </div>
            ))}
          </div>

          <div className="row g-4 mt-0" data-reveal="stagger">
            {[
              { p: isletb, body: <ul className="chip-list mb-0">{['hebrew', 'greek', 'aramaic'].map((k) => <li key={k}>{t(k)}</li>)}</ul> },
              { p: empk, body: <p>{t('sumEmpk')}</p> }
            ].map(({ p, body }) => (
              <div className="col-lg-6" key={p.id}>
                <Link href={{ pathname: '/formations', hash: p.id }} className="card-link">
                  <article className="feature-card school-card">
                    <span className="icon-tile" aria-hidden="true">
                      <i className={`ph ${p.icon}`} />
                    </span>
                    <div>
                      <span className="program-level">{p.level[l]}</span>
                      <h3>{p.name[l]}</h3>
                      {body}
                    </div>
                  </article>
                </Link>
              </div>
            ))}
          </div>

          <ul className="perk-list" data-reveal>
            <li>{t('perkSchedule')}</li>
            <li>{t('perkCampus')}</li>
            <li>{t('perkOnline')}</li>
            <li>{t('perkFee', { fee: applicationFeeUsd })}</li>
          </ul>
        </div>
      </section>

      {/* 4. Mission et valeurs, regroupées */}
      <section className="section section-alt">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <span data-reveal className="eyebrow">{t('whyEyebrow')}</span>
              <h2 data-reveal="type" className="section-title">{t('whyTitle')}</h2>
              <p data-reveal="line" className="mission-text">{t('missionShort')}</p>
              <div className="value-tiles" data-reveal="stagger">
                {values.map((v) => (
                  <div className="value-tile" key={v.letter + v.title}>
                    <span className="value-letter" aria-hidden="true">
                      {v.letter}
                    </span>
                    <strong>{v.title}</strong>
                    <span>{v.sub}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-6">
              <div className="d-grid gap-3" data-reveal="stagger">
                {benefits.map((b) => (
                  <div className="benefit-card" key={b.title}>
                    <span className="icon-tile" aria-hidden="true">
                      <i className={`ph ${b.icon}`} />
                    </span>
                    <div>
                      <h3>{b.title}</h3>
                      <p>{b.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Preuve sociale : témoignages (s'il y en a) et photos de la vie de la Faculté */}
      <section className="section">
        <div className="container">
          <span data-reveal className="eyebrow">{testimonials.length ? t('proofEyebrow') : about('lifeEyebrow')}</span>
          <h2 data-reveal="type" className="section-title mb-4">{testimonials.length ? t('proofTitle') : about('lifeTitle')}</h2>

          {testimonials.length > 0 && (
            <div className="row g-4 mb-4" data-reveal="stagger">
              {testimonials.slice(0, 3).map((q) => (
                <div className="col-lg-4" key={q.name}>
                  <figure className="feature-card testimonial">
                    <blockquote>{q.quote[l]}</blockquote>
                    <figcaption>
                      <span className="person-initials" aria-hidden="true">
                        {q.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('')}
                      </span>
                      <span>
                        <strong>{q.name}</strong>
                        <small>{q.role[l]}</small>
                      </span>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          )}

          <div className="home-gallery" data-reveal="stagger">
            {[bigPhoto, ...smallPhotos].map((p, i) => (
              <Image
                key={p.src}
                src={asset(p.src)}
                alt={about('photoAlt', { n: i + 1 })}
                width={p.width}
                height={p.height}
                sizes={i === 0 ? '(min-width: 992px) 50vw, 100vw' : '(min-width: 992px) 25vw, 50vw'}
                className={i === 0 ? 'is-big' : p.height > p.width ? 'is-portrait' : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Le fondateur et les enseignants */}
      <section className="section founder-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center" data-reveal="stagger">
            <div className="col-md-5 col-lg-4">
              <Image
                src={founder.photo}
                alt={founder.name}
                width={600}
                height={600}
                sizes="(min-width: 992px) 33vw, (min-width: 768px) 40vw, 100vw"
                className="founder-portrait"
              />
            </div>
            <div className="col-md-7 col-lg-8">
              <span className="eyebrow">{pendingInfo.founderQuote ? t('founderWordEyebrow') : t('founderEyebrow')}</span>
              {pendingInfo.founderQuote ? (
                <>
                  <blockquote className="founder-quote">« {pendingInfo.founderQuote[l]} »</blockquote>
                  {pendingInfo.founderBio && <p className="founder-bio">{pendingInfo.founderBio[l]}</p>}
                  <p className="founder-name">{founder.name}</p>
                </>
              ) : (
                <>
                  <h2 className="founder-quote">{founder.name}</h2>
                  {pendingInfo.founderBio && <p className="founder-bio">{pendingInfo.founderBio[l]}</p>}
                </>
              )}
              <p className="founder-role">
                {common('founderAndDean')}, {siteConfig.name[l]}
              </p>
              <p className="faculty-stat">
                <i className="ph ph-student" aria-hidden="true" />
                {t('facultyStat', { count: doctorsCount })}
              </p>
            </div>
          </div>

          <div className="row g-3 mt-4" data-reveal="stagger">
            {teachers.map((p) => (
              <div className="col-sm-6 col-lg-3" key={p.name}>
                <div className="teacher-card">
                  <span className="person-initials" aria-hidden="true">
                    {p.name
                      .replace(/^(Rév\.|Past\.)\s+(Dr\s+)?/, '')
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join('')}
                  </span>
                  <span>
                    <strong>{p.name.replace(/, PhD$/, '')}</strong>
                    <small>{p.department}</small>
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <Link href={{ pathname: '/la-faculte', hash: 'equipe' }} className="btn btn-outline-light">
              {t('facultyCta')} <i className="ph ph-arrow-right ms-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. S'inscrire en 4 étapes */}
      <section className="section">
        <div className="container">
          <span data-reveal className="eyebrow">{t('stepsEyebrow', { year: academicYear })}</span>
          <h2 data-reveal="type" className="section-title">{t('stepsTitle')}</h2>
          <p data-reveal className="lead-muted mb-4">
            {pendingInfo.applicationDeadline
              ? t('stepsLeadDeadline', { date: pendingInfo.applicationDeadline[l] })
              : t('stepsLead', { year: academicYear })}
          </p>
          <ol className="row g-4 list-unstyled steps" data-reveal="stagger">
            {steps.map((s) => (
              <li className="col-sm-6 col-xl-3" key={s.n}>
                <div className="feature-card step-card">
                  <span className="step-big" aria-hidden="true">
                    {s.n}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="apply-band" data-reveal>
            <div>
              <h2>{t('ctaTitle')}</h2>
              <p>{t('ctaText')}</p>
            </div>
            <div className="d-flex flex-wrap gap-3">
              <a href={applicationFormUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                {t('ctaForm')} <i className="ph ph-arrow-up-right ms-1" aria-hidden="true" />
              </a>
              <Link href={{ pathname: '/admissions', hash: 'pieces' }} className="btn btn-outline-light">
                {t('ctaDocs')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Campus et contact (une seule fois sur la page) */}
      <section className="section section-alt">
        <div className="container">
          <div className="visit-card" data-reveal>
            <div className="visit-body">
              <span className="eyebrow">{t('visitEyebrow')}</span>
              <h2 className="section-title">{t('campusTitle')}</h2>
              <ul className="visit-list">
                <li>
                  <i className="ph ph-map-pin" aria-hidden="true" />
                  <span>
                    <strong>{address.street}</strong>
                    {capitalize(address.landmark[l])}, {address.city}
                  </span>
                </li>
                <li>
                  <i className="ph ph-phone" aria-hidden="true" />
                  <span>
                    <a href={tel}>
                      <strong>{siteConfig.phone}</strong>
                    </a>
                    {wa ? t('phoneAndWhatsapp') : t('phoneOnly')}
                  </span>
                </li>
                <li>
                  <i className="ph ph-envelope-simple" aria-hidden="true" />
                  <span>
                    <a href={`mailto:${siteConfig.email}`} className="text-break">
                      <strong>{siteConfig.email}</strong>
                    </a>
                    {t('emailNote')}
                  </span>
                </li>
                {pendingInfo.officeHours && (
                  <li>
                    <i className="ph ph-clock" aria-hidden="true" />
                    <span>
                      <strong>{pendingInfo.officeHours[l]}</strong>
                      {t('hoursNote')}
                    </span>
                  </li>
                )}
              </ul>
              <a href={address.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                {t('directions')} <i className="ph ph-arrow-up-right ms-1" aria-hidden="true" />
              </a>
            </div>
            <div className="visit-photo">
              <Image src={campusPhoto.src} alt={t('campusPhotoAlt')} fill sizes="(min-width: 992px) 50vw, 100vw" />
              <span className="visit-pin">
                <i className="ph ph-map-pin" aria-hidden="true" /> FATEC · Bd Triomphal
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Dons */}
      <section className="section">
        <div className="container">
          <div className="donate-card" data-reveal>
            <div>
              <h2>{t('supportTitle')}</h2>
              <p>{t('supportText')}</p>
              <Link href="/soutenir" className="donate-more">
                {t('supportCta')} <i className="ph ph-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <ul className="donate-list">
              {pendingInfo.mobileMoney.length > 0 ? (
                pendingInfo.mobileMoney.map((m) => (
                  <li key={m.name}>
                    <span>{m.name}</span>
                    <strong>{m.number}</strong>
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <span>{t('donateCall')}</span>
                    <a href={tel}>
                      <strong>{siteConfig.phone}</strong>
                    </a>
                  </li>
                  {wa && (
                    <li>
                      <span>{common('whatsappShort')}</span>
                      <a href={wa} target="_blank" rel="noopener noreferrer">
                        <strong>{t('donateWhatsapp')}</strong>
                      </a>
                    </li>
                  )}
                  <li>
                    <span>{t('donateEmail')}</span>
                    <a href={`mailto:${siteConfig.email}`} className="text-break">
                      <strong>{siteConfig.email}</strong>
                    </a>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
