import type { ReactNode } from "react";
import Link from "next/link";
import { CalendarCheck, ClipboardList, Dumbbell, MessageCircle, Star, Target } from "lucide-react";
import { languagePath } from "@/lib/i18n/routing";
import { siteLanguage } from "@/lib/site-language";
import { coachAccent, coachContactHref, contactTypes, displayCoachPrice, mediaHref, type CoachPageData } from "@/lib/coach-website";
import { coachLabels, localizedCoachCode } from "@/lib/coach-website-copy";
import { coachWebsiteThemeVariables } from "@/lib/coach-website-theme";
import { DEFAULT_PHOTO_EFFECTS, HERO_LAYOUTS, initials, orderedSections, type PublicSection } from "@/lib/coach-website-presentation";
import CoachBackground from "./CoachBackground";
import CoachStickyAction from "./CoachStickyAction";
import CoachLightbox from "./CoachLightbox";
import CoachApplicationLink from "./CoachApplicationLink";
import CoachAnalytics, { CoachPrivacyButton,CoachShareButton } from "./CoachAnalytics";
import type { ApplicationOptions } from "@/lib/coaching-request-server";
import styles from "./coach.module.css";

const aboutOrder = ["story", "motivation", "philosophy", "principles", "difference", "approach"] as const;
const experienceOrder = ["certifications", "qualifications", "achievements", "awards"] as const;
const social = { instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube", facebook: "Facebook", whatsapp: "WhatsApp" };
const coachingSteps = [[MessageCircle, "shareGoal"], [ClipboardList, "discussOptions"], [CalendarCheck, "agreeStart"]] as const;

function Photo({ src, alt, className, priority = false }: {
  src?: string | null; alt: string; className: string; priority?: boolean;
}) {
  if (!src) return null;
  // Serving this path directly rechecks publication state on every request.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} loading={priority ? "eager" : "lazy"}
    fetchPriority={priority ? "high" : "auto"} decoding="async" />;
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className={styles.section} aria-labelledby={id + "-title"}>
    <h2 id={id + "-title"} className={styles.sectionTitle} data-coach-section={id === "questions" ? undefined : id}>{title}</h2>
    {children}
  </section>;
}

function TextCards({ children }: { children: ReactNode }) {
  return <div className={styles.textGrid}>{children}</div>;
}

export default function CoachWebsite({ profile, example, preview = false, previewThemeOverride = false, previewImages, intakeEnabled = false, application, source,publication }: {
  example?: { label: string; back: string; returnHref: string; applyHref: string };
  profile: CoachPageData; preview?: boolean; previewThemeOverride?: boolean; intakeEnabled?: boolean;
  previewImages?: Record<string, string>;
  application?: ApplicationOptions | null; source?:string; publication?:string;
}) {
  const { branding, about, experience, coaching, packages, testimonials, transformations, locale } = profile;
  const t = coachLabels(locale);
  const imageHref = (id?: string) => {
    if (!previewImages) return mediaHref(id, preview);
    const image = id && /^draft-[0-9]+$/.test(id) ? previewImages[id] : undefined;
    return image && /^data:image\/jpeg;base64,[a-z\d+/=]+$/i.test(image) && image.length <= 240_000 ? image : null;
  };
  const apply = t("applyNow");
  const name = branding.name.trim();
  const contacts = contactTypes.flatMap((kind) => {
    const href = coachContactHref(kind, profile.contact[kind]);
    if (!href) return [];
    const handle = kind === "instagram" && /^\/([a-z0-9._]{1,30})\/?$/i.exec(new URL(href).pathname);
    const label = handle ? "@" + handle[1] : kind in social ? social[kind as keyof typeof social] : t(kind);
    return [{ kind, href, label }];
  });
  const intakeHref = preview ? "/coach/preview/apply" : "/coach/" + branding.slug + "/apply";
  const useLegacyApplication = !preview && !intakeEnabled && Boolean(application);
  const primaryAction = (className: string, label: string = apply, packageId?: string, legacyKey?: string) => {
    // The sample lives outside the localized layout. Reload it to restore the tour language.
    if (preview && example) return <a className={className} href={example.applyHref}>
      {label} <span aria-hidden="true">↗</span>
    </a>;
    if (useLegacyApplication) {
      return <CoachApplicationLink slug={branding.slug} label={label} packageKey={legacyKey} source={source} className={className} />;
    }
    const url = packageId ? intakeHref + "?package=" + encodeURIComponent(packageId) : intakeHref;
    return <Link className={className} href={url} prefetch={false} data-coach-apply={preview ? undefined : ""}>
      {label} <span aria-hidden="true">?</span>
    </Link>;
  };
  const location = [coaching.city, coaching.country && localizedCoachCode(locale, "region", coaching.country)].filter(Boolean).join(", ");
  const specialties = profile.specializations.flatMap((code) => profile.specializationLabels[code] ? [profile.specializationLabels[code]] : []);
  const packagedServices = new Set(packages.flatMap((offer) => offer.services));
  const otherServices = coaching.services.filter((service) => !packagedServices.has(service));
  const languages = coaching.languages.map((code) => localizedCoachCode(locale, "language", code));
  const proof = transformations.flatMap((item) => {
    const before = imageHref(item.before);
    const after = imageHref(item.after);
    return before && after ? [{ ...item, before, after }] : [];
  });
  const normalizeBio = (value?: string) => value?.trim().replace(/\s+/g, " ").toLowerCase();
  const aboutSections = aboutOrder.filter((key) => about[key]?.trim() &&
    (key !== "story" || normalizeBio(about.story) !== normalizeBio(about.summary)));
  const hasExperience = [experience.years, experience.clients, ...experienceOrder.map((key) => experience[key])].some((value) => value?.trim());
  const aboutPhoto = profile.presentation?.about_photo;
  const hasAbout = Boolean(about.summary?.trim() || aboutSections.length || hasExperience || imageHref(aboutPhoto));
  const hasCoaching = Boolean(coaching.modes.length);
  const coachingTitle = t("howItWorks");
  const style = coachWebsiteThemeVariables(profile.design, coachAccent(branding.color), profile.presentation);
  const cover = imageHref(branding.cover);
  const portrait = imageHref(branding.photo);
  const layout = profile.presentation?.layout && HERO_LAYOUTS.includes(profile.presentation.layout) ? profile.presentation.layout : "split";
  const background = profile.presentation?.background ?? (cover ? { kind: "cover" as const, x: 50, y: 50, ...DEFAULT_PHOTO_EFFECTS } : undefined);
  const promise = profile.presentation?.promise?.trim() || about.summary?.trim().split(/\r?\n/, 1)[0];
  const stats = (["years", "clients"] as const).filter((key) => experience[key]?.trim());
  const facts = [...coaching.modes.map(t), location, coaching.availability && t(coaching.availability)].filter(Boolean);
  const report = "mailto:wings.app@yahoo.com?subject=" + encodeURIComponent("Report coaching website: " + branding.slug)
    + "&body=" + encodeURIComponent("https://www.wingsapp.fit/coach/" + branding.slug + "\n\n");

  const faq = profile.presentation?.faq?.filter(({ question, answer }) => question.trim() && answer.trim()) ?? [];
  const gallery = profile.presentation?.gallery?.filter((id) => imageHref(id)) ?? [];
  const rating = Number(profile.presentation?.rating);
  const showRating = rating >= 1 && rating <= 5 && Number.isFinite(rating);
  const titles: Record<PublicSection, string> = {
    results: t("results"), about: t("about"), offers: t("offers"), testimonials: t("testimonials"),
    coaching: coachingTitle, services: t("serviceSection"), gallery: t("gallery"), questions: t("questions"),
  };
  const sections: Record<PublicSection, ReactNode> = {
    results: proof.length > 0 && <Section id="results" title={t("results")}>
        <div className={styles.resultGrid}>{proof.map((item, index) => <article key={index} className={styles.resultCard}>
          <CoachLightbox closeLabel={t("close")} compareLabel={t("compare")} frames={[
            { src: item.before, alt: [t("before"), item.title].filter(Boolean).join(" · "), label: t("before") },
            { src: item.after, alt: [t("after"), item.title].filter(Boolean).join(" · "), label: t("after") },
          ]} />
          {(item.title || item.description || item.duration || item.results) && <div className={styles.resultCopy}>
            {!!item.title && <h3>{item.title}</h3>}
            {!!item.description && <p>{item.description}</p>}
            {(item.duration || item.results) && <dl className={styles.resultFacts}>
              {!!item.duration && <div><dt>{t("duration")}</dt><dd>{item.duration}</dd></div>}
              {!!item.results && <div><dt>{t("outcome")}</dt><dd>{item.results}</dd></div>}
            </dl>}
          </div>}
        </article>)}</div>
      </Section>,
    about: hasAbout && <Section id="about" title={t("about")}>
        {(!!about.summary?.trim() || imageHref(aboutPhoto)) && <div className={styles.aboutLead}>
          <div>{!!about.summary?.trim() && <p>{about.summary}</p>}</div>
          <Photo src={imageHref(aboutPhoto)} alt={name} className={styles.aboutPhoto} />
        </div>}
        {aboutSections.length > 0 && <TextCards>{aboutSections.map((key) => <article key={key}>
          <h3>{t(key)}</h3><p>{about[key]}</p>
        </article>)}</TextCards>}
        {hasExperience && <div id="experience" className={styles.experience}>
        <h3 data-coach-section="experience">{t("experience")}</h3>
        {(experience.years?.trim() || experience.clients?.trim()) && <dl className={styles.stats}>
          {(["years", "clients"] as const).filter((key) => experience[key]?.trim()).map((key) => <div key={key}>
            <dt>{t(key)}</dt><dd>{experience[key]}</dd>
          </div>)}
        </dl>}
        {experienceOrder.some((key) => experience[key]?.trim()) && <TextCards>
          {experienceOrder.filter((key) => experience[key]?.trim()).map((key) => <article key={key}>
            <h3>{t(key)}</h3><p>{experience[key]}</p>
          </article>)}
        </TextCards>}
        <p className={styles.attribution}>{t("byCoach")}</p>
        </div>}
      </Section>,
    offers: packages.length > 0 && <Section id="offers" title={t("offers")}>
        <div className={styles.offerGrid}>{packages.map((offer, index) => {
          const price = displayCoachPrice(offer, locale);
          return <article key={index} className={styles.offer} data-coach-package={index}>
          <h3>{offer.name}</h3>
          {!!offer.description?.trim() && <p>{offer.description}</p>}
          <div className={styles.offerPrice}>
            {price !== null ? <><strong>{price}</strong>{!!offer.period && <span>{t(offer.period)}</span>}</>
              : <span>{t("forPrice")}</span>}
          </div>
          {offer.services.length > 0 && <ul className={styles.list}>{offer.services.map((service) => <li key={service}>{t(service)}</li>)}</ul>}
          {primaryAction(styles.offerAction, t("choosePackage"), offer.id,
            application?.packages[index]?.name === offer.name ? application.packages[index].key : undefined)}
          </article>;
        })}</div>
      </Section>,
    testimonials: testimonials.length > 0 && <Section id="testimonials" title={t("testimonials")}>
        <div className={styles.quoteGrid}>{testimonials.map((item, index) => <figure key={index} className={styles.quote}>
          <blockquote>{item.text}</blockquote>
          <figcaption><Photo src={imageHref(item.photo)} alt="" className={styles.quotePhoto} />{item.name}</figcaption>
        </figure>)}</div>
        <p className={styles.attribution}>{t("byCoach")}</p>
      </Section>,
    coaching: hasCoaching && <Section id="coaching" title={coachingTitle}>
        <ol className={styles.steps}>
          {coachingSteps.map(([Icon, key]) => <li key={key}><Icon size={22} aria-hidden="true" /><h3>{t(key)}</h3></li>)}
        </ol>
      </Section>,
    services: (specialties.length + otherServices.length + languages.length + coaching.clients.length > 0) &&
      <Section id="services" title={titles.services}>
        <div className={styles.serviceCards}>
          {specialties.map((label, index) => <article key={index}><Target aria-hidden="true" size={23} /><h3>{label}</h3></article>)}
          {otherServices.map((key) => <article key={key}><Dumbbell aria-hidden="true" size={23} /><h3>{t(key)}</h3></article>)}
          {languages.length > 0 && <article><MessageCircle aria-hidden="true" size={23} /><h3>{t("languages")}</h3><p>{languages.join(" ? ")}</p></article>}
          {coaching.clients.length > 0 && <article><Star aria-hidden="true" size={23} /><h3>{t("clientTypes")}</h3><p>{coaching.clients.map(t).join(" ? ")}</p></article>}
        </div>
      </Section>,
    gallery: gallery.length > 0 && <Section id="gallery" title={titles.gallery}>
      <div className={styles.gallery}>{gallery.map((id) => <Photo key={id} src={imageHref(id)} alt="" className={styles.galleryPhoto} />)}</div>
    </Section>,
    questions: faq.length >= 3 && <Section id="questions" title={titles.questions}>
      <div className={styles.faq}>{faq.map(({ question, answer }, index) => <details key={index}>
        <summary>{question}</summary><p>{answer}</p>
      </details>)}</div>
    </Section>,
  };
  const shown = orderedSections(profile.presentation?.sections).filter(({ id, visible }) => visible && sections[id]);
  const nav = [...shown.slice(0, 4).map(({ id }) => [id, titles[id]]), ["contact", t("contact")]];

  return <div className={styles.site} style={style} lang={locale}
    data-coach-website={!preview ? "" : undefined} data-has-sticky-action={!preview}>
    {!preview && <CoachAnalytics key={branding.slug + ":" + source} slug={branding.slug} publication={publication} marketplace={source === "web_marketplace"} />}
    {preview && <aside className={styles.preview}>{example ? <>
      {example.label} · <a href={example.returnHref}><u>{example.back}</u></a>
    </> : t(previewThemeOverride ? "previewThemeOverride" : "preview")}</aside>}
    <header className={styles.top}>
      <div className={styles.topInner}>
        <a className={styles.wordmark} href="#top">
          <Photo src={imageHref(branding.logo)} alt="" className={styles.logo} />
          {name || t("coach")}
        </a>
        {nav.length > 0 && <nav aria-label={name || t("coach")} className={styles.navigation}>
          {nav.map(([id, label]) => <a key={id} href={"#" + id}>{label}</a>)}
        </nav>}
        {primaryAction(styles.topAction)}
      </div>
    </header>

    <main id="top" className={styles.main}>
      <section className={styles.hero} data-coach-hero="" data-layout={layout}>
        <CoachBackground background={background} cover={cover} base={style["--coach-hero"]} accent={style["--coach-accent"]} priority />
        <div className={styles.heroPortrait} data-monogram={!portrait} data-example={example ? "" : undefined}>
          {portrait ? <Photo src={portrait} alt={name || t("coach")}
            priority={background?.kind !== "cover" && background?.kind !== "library"} className={styles.heroImage} />
            : <span aria-hidden="true">{initials(name)}</span>}
        </div>
        <div className={styles.heroCopy} data-hero-copy="">
          <h1>{name || t("coach")}</h1>
          {!!branding.headline.trim() && <p className={styles.headline}>{branding.headline}</p>}
          {promise && <p className={styles.summary}>{promise}</p>}
          {facts.length > 0 && <ul className={styles.facts}>{facts.map((fact, index) => <li key={index}>{fact}</li>)}</ul>}
          {(stats.length > 0 || showRating) && <dl className={styles.heroStats}>{stats.map((key) => <div key={key}>
            <dt>{t(key)}</dt><dd>{experience[key]}</dd>
          </div>)}{showRating && <div>
            <dt>{t("rating")}</dt><dd>{new Intl.NumberFormat(locale).format(rating)} / 5</dd>
          </div>}</dl>}
          {primaryAction(styles.action)}
        </div>
      </section>

      {shown.map(({ id }) => <div key={id}>{sections[id]}</div>)}

      <section className={styles.final} id="contact" aria-labelledby="contact-title">
        {profile.presentation?.final_background && <CoachBackground background={profile.presentation.final_background}
          cover={cover} base={style["--coach-hero"]} accent={style["--coach-accent"]} />}
        <div className={styles.finalContent} data-hero-copy="">
          <div>
            <h2 id="contact-title" className={styles.sectionTitle} data-coach-section="contact">{t("finalTitle")}</h2>
            <p>{t("finalBody")}</p>
          </div>
          {primaryAction(styles.action)}
          {contacts.length > 0 && <ul className={styles.contactLinks}>{contacts.map(({ kind, href, label }) => <li key={kind}>
            <a href={href} data-coach-contact={kind} rel="noopener noreferrer">{label} <span aria-hidden="true">?</span></a>
          </li>)}</ul>}
        </div>
      </section>
    </main>

    <footer className={styles.footer}>
      <Link className={styles.powered} href="/" prefetch={false}>{t("powered")}</Link>
      <div>
        <Link prefetch={false} href={languagePath("/privacy-policy", siteLanguage(locale))}>{t("privacy")}</Link>
        <Link prefetch={false} href={languagePath("/terms-of-service", siteLanguage(locale))}>{t("terms")}</Link>
        <Link prefetch={false} href={languagePath("/cookie-policy", siteLanguage(locale))}>{t("cookies")}</Link>
        {!preview && <CoachPrivacyButton locale={locale} className={styles.footerButton} />}
        {!preview && <CoachShareButton locale={locale} slug={branding.slug} className={styles.footerButton} />}
        {!preview && <a href={report}>{t("report")}</a>}
      </div>
    </footer>
    {!preview && <CoachStickyAction>{primaryAction(styles.action)}</CoachStickyAction>}
  </div>;
}
