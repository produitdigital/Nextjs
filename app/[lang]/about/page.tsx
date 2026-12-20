
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const SITE_URL = "https://virtuel-compta.vercel.app";
const IMAGE_URL = `${SITE_URL}/images/about.webp`;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const isEnglish = lang === "en";

  const title = isEnglish
    ? "About | Virtual Accounting Assistant"
    : "À Propos | Assistant Virtuel Comptable";

  const description = isEnglish
    ? "Discover my background, accounting skills and digital tools for supporting SMEs and entrepreneurs."
    : "Découvrez mon parcours, mes compétences comptables et mes outils pour accompagner les PME et entrepreneurs.";

  return {
    title,
    description,
    robots: "index, follow",
    authors: [{ name: "Virtuel Comptable" }],

    alternates: {
      canonical: `${SITE_URL}/${lang}/about`,
      languages: {
        fr: `${SITE_URL}/fr/about`,
        en: `${SITE_URL}/en/about`,
      },
    },

    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${lang}/about`,
      type: "website",
      siteName: "Virtuel Comptable",
      locale: isEnglish ? "en_US" : "fr_FR",
      images: [
        {
          url: IMAGE_URL,
          width: 800,
          height: 1000,
          alt: isEnglish
            ? "Professional accounting assistant portrait"
            : "Portrait professionnel d'assistant comptable",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [IMAGE_URL],
    },
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = lang === "en" ? "en" : "fr";
  const isEnglish = locale === "en";

  const t = {
    fr: {
      label: "VIRTUEL COMPTABLE",
      title: "À propos de moi",
      subtitle:
        "Votre partenaire en assistance comptable et administrative.",
      intro:
        "J'accompagne les PME et les entrepreneurs dans leurs tâches comptables et administratives grâce à des services à distance fiables et organisés.",
      button: "Découvrir mes services",
      parcours: "Mon parcours",
      formation: "Formation",
      formationText:
        "Licence en Gestion et Master I en Finance et Comptabilité à l'Université Andrainjato de Fianarantsoa.",
      experience: "Expérience professionnelle",
      experienceText:
        "Expérience en comptabilité et services administratifs, avec un intérêt particulier pour la gestion financière des entreprises.",
      competences: "Mes compétences et outils",
      accounting: "Logiciels comptables",
      office: "Pack Office",
      officeText: "Word, Excel, PowerPoint, Access et Outlook.",
      google: "Google Workspace",
      googleText: "Gmail, Drive, Calendar et Sheets.",
      other: "Autres outils",
      otherText: "Canva, Trello et Notion.",
      software:
        "Xero, QuickBooks, Zoho Books, Navision, Sage 100, Sage Saari et Odoo.",
      services: "Mes services",
      serviceList: [
        "Tenue de livres",
        "Rapprochement bancaire",
        "Pré-comptabilité",
        "Gestion des factures",
        "Support clients et fournisseurs",
      ],
      mission: "Ma mission",
      missionText:
        "Simplifier la gestion comptable et administrative des entreprises grâce à un accompagnement à distance fiable, organisé et professionnel.",
      missionText2:
        "Vous permettre de consacrer davantage de temps au développement de votre activité.",
      values: "Mes valeurs",
      value1: "Rigueur",
      value2: "Fiabilité",
      value3: "Confidentialité",
      value4: "Organisation",
      value5: "Engagement",
      ctaTitle: "Travaillons ensemble",
      ctaText:
        "Vous recherchez un accompagnement comptable et administratif adapté à votre activité ? Parlons de votre projet.",
      ctaButton: "Me contacter",
      contact: "Contact rapide",
      email: "Email",
      phone: "Téléphone",
      imageAlt: "Portrait professionnel de votre assistant virtuel comptable",
    },

    en: {
      label: "VIRTUEL COMPTABLE",
      title: "About Me",
      subtitle:
        "Your partner in accounting and administrative support.",
      intro:
        "I support SMEs and entrepreneurs with their accounting and administrative tasks through reliable and well-organized remote services.",
      button: "Discover my services",
      parcours: "My Background",
      formation: "Education",
      formationText:
        "Bachelor's degree in Management and first year of Master's studies in Finance and Accounting at Andrainjato University, Fianarantsoa.",
      experience: "Professional Experience",
      experienceText:
        "Experience in accounting and administrative services, with a particular interest in business financial management.",
      competences: "My Skills and Tools",
      accounting: "Accounting Software",
      office: "Microsoft Office",
      officeText: "Word, Excel, PowerPoint, Access and Outlook.",
      google: "Google Workspace",
      googleText: "Gmail, Drive, Calendar and Sheets.",
      other: "Other Tools",
      otherText: "Canva, Trello and Notion.",
      software:
        "Xero, QuickBooks, Zoho Books, Navision, Sage 100, Sage Saari and Odoo.",
      services: "My Services",
      serviceList: [
        "Bookkeeping",
        "Bank Reconciliation",
        "Pre-accounting",
        "Invoice Management",
        "Customer and Supplier Support",
      ],
      mission: "My Mission",
      missionText:
        "To simplify business accounting and administrative management through reliable, organized and professional remote support.",
      missionText2:
        "To help you dedicate more time to growing your business.",
      values: "My Values",
      value1: "Accuracy",
      value2: "Reliability",
      value3: "Confidentiality",
      value4: "Organization",
      value5: "Commitment",
      ctaTitle: "Let's Work Together",
      ctaText:
        "Looking for accounting and administrative support tailored to your business? Let's discuss your project.",
      ctaButton: "Contact Me",
      contact: "Quick Contact",
      email: "Email",
      phone: "Phone",
      imageAlt: "Professional portrait of your virtual accounting assistant",
    },
  }[locale];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Virtuel Comptable",
    jobTitle: isEnglish
      ? "Virtual Accounting Assistant"
      : "Assistant Virtuel Comptable",
    description: t.subtitle,
    url: `${SITE_URL}/${locale}/about`,
    image: IMAGE_URL,
    knowsAbout: [
      "Accounting",
      "Bookkeeping",
      "Bank Reconciliation",
      "Financial Management",
      "Administrative Support",
    ],
  };

  const services = [
    {
      fr: "Tenue de livres",
      en: "Bookkeeping",
      icon: "📊",
    },
    {
      fr: "Rapprochement bancaire",
      en: "Bank Reconciliation",
      icon: "🏦",
    },
    {
      fr: "Pré-comptabilité",
      en: "Pre-accounting",
      icon: "📁",
    },
    {
      fr: "Gestion des factures",
      en: "Invoice Management",
      icon: "🧾",
    },
    {
      fr: "Support clients et fournisseurs",
      en: "Customer and Supplier Support",
      icon: "🤝",
    },
  ];

  const values = [
    { title: t.value1, icon: "✓" },
    { title: t.value2, icon: "✓" },
    { title: t.value3, icon: "✓" },
    { title: t.value4, icon: "✓" },
    { title: t.value5, icon: "✓" },
  ];

  return (
    <>
      <Script
        id="schema-about"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      <main className="min-h-screen bg-white text-slate-800">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
          <div className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-20">

            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">

              {/* Portrait */}
              <div className="relative mx-auto w-full max-w-md">
                <div className="absolute -inset-3 rounded-3xl bg-blue-900/10 blur-2xl" />

                <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-2 shadow-xl">
                  <Image
                    src="/images/about.webp"
                    alt={t.imageAlt}
                    width={800}
                    height={1000}
                    priority
                    sizes="(max-width: 768px) 90vw, 450px"
                    className="h-auto w-full rounded-2xl object-cover"
                  />
                </div>
              </div>

              {/* Introduction */}
              <div className="text-center md:text-left">

                <span className="mb-5 inline-block rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold tracking-widest text-blue-900">
                  {t.label}
                </span>

                <h1 className="mb-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">
                  {t.title}
                </h1>

                <h2 className="mb-5 text-xl font-semibold leading-relaxed text-blue-900 md:text-2xl">
                  {t.subtitle}
                </h2>

                <p className="mb-8 text-base leading-8 text-slate-600">
                  {t.intro}
                </p>

                <Link
                  href={`/${locale}/services`}
                  className="inline-flex items-center justify-center rounded-full bg-violet-600 px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-violet-700"
                >
                  {t.button}
                  <span className="ml-2" aria-hidden="true">→</span>
                </Link>

              </div>
            </div>
          </div>
        </section>

        {/* BACKGROUND / EDUCATION */}
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">

          <div className="mb-10 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-700">
              {t.label}
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
              {t.parcours}
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-blue-800" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                🎓
              </div>

              <h3 className="mb-3 text-xl font-bold text-blue-900">
                {t.formation}
              </h3>

              <p className="leading-7 text-slate-600">
                {t.formationText}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                💼
              </div>

              <h3 className="mb-3 text-xl font-bold text-blue-900">
                {t.experience}
              </h3>

              <p className="leading-7 text-slate-600">
                {t.experienceText}
              </p>
            </div>

          </div>
        </section>

        {/* SKILLS */}
        <section className="bg-slate-50 py-16">
          <div className="mx-auto max-w-6xl px-4 md:px-8">

            <div className="mb-10 text-center">
              <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
                {t.competences}
              </h2>
              <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-blue-800" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-4 text-3xl">📊</div>
                <h3 className="mb-4 font-bold text-blue-900">
                  {t.accounting}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Xero",
                    "QuickBooks",
                    "Zoho Books",
                    "Navision",
                    "Sage 100",
                    "Sage Saari",
                    "Odoo",
                  ].map((software) => (
                    <span
                      key={software}
                      className="rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-xs font-medium text-blue-900"
                    >
                      {software}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-4 text-3xl">💻</div>
                <h3 className="mb-3 font-bold text-blue-900">
                  {t.office}
                </h3>
                <p className="text-sm leading-7 text-slate-600">
                  {t.officeText}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-4 text-3xl">☁️</div>
                <h3 className="mb-3 font-bold text-blue-900">
                  {t.google}
                </h3>
                <p className="text-sm leading-7 text-slate-600">
                  {t.googleText}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-4 text-3xl">🛠️</div>
                <h3 className="mb-3 font-bold text-blue-900">
                  {t.other}
                </h3>
                <p className="text-sm leading-7 text-slate-600">
                  {t.otherText}
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* SERVICES */}
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">

          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
              {t.services}
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-blue-800" />
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {services.map((service) => (
              <div
                key={service.en}
                className="flex items-center gap-3 rounded-xl border border-blue-100 bg-white px-5 py-4 shadow-sm transition hover:border-blue-300 hover:shadow-md"
              >
                <span className="text-xl" aria-hidden="true">
                  {service.icon}
                </span>
                <span className="text-sm font-semibold text-slate-700">
                  {isEnglish ? service.en : service.fr}
                </span>
              </div>
            ))}
          </div>

        </section>

        {/* MISSION */}
        <section className="bg-blue-950 py-16 text-white">
          <div className="mx-auto max-w-4xl px-4 text-center md:px-8">

            <div className="mb-5 text-4xl">🎯</div>

            <h2 className="mb-6 text-3xl font-extrabold md:text-4xl">
              {t.mission}
            </h2>

            <p className="mb-4 text-base leading-8 text-blue-100 md:text-lg">
              {t.missionText}
            </p>

            <p className="text-base leading-8 text-blue-200">
              {t.missionText2}
            </p>

          </div>
        </section>

        {/* VALUES */}
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">

          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
              {t.values}
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-blue-800" />
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border border-slate-100 bg-white p-5 text-center shadow-sm"
              >
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-900">
                  {value.icon}
                </div>

                <h3 className="text-sm font-semibold text-slate-700">
                  {value.title}
                </h3>
              </div>
            ))}
          </div>

        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-violet-50 to-slate-100 px-4 py-16">
          <div className="mx-auto max-w-3xl text-center">

            <h2 className="mb-5 text-3xl font-extrabold text-slate-900 md:text-4xl">
              {t.ctaTitle}
            </h2>

            <p className="mb-8 leading-8 text-slate-600">
              {t.ctaText}
            </p>

            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center justify-center rounded-full bg-violet-600 px-9 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-violet-700"
            >
              {t.ctaButton}
              <span className="ml-2" aria-hidden="true">→</span>
            </Link>

          </div>
        </section>

        {/* CONTACT */}
        <section className="mx-auto max-w-4xl px-4 py-14 md:px-8">

          <div className="rounded-2xl border border-slate-100 bg-white p-7 text-center shadow-sm md:p-10">

            <h2 className="mb-7 text-2xl font-extrabold text-slate-900">
              {t.contact}
            </h2>

            <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-10">

              <div>
                <p className="mb-1 text-sm font-medium text-slate-500">
                  {t.email}
                </p>
                <a
                  href="mailto:rjeantsioriniaina@gmail.com"
                  className="break-all font-semibold text-blue-900 hover:underline"
                >
                  rjeantsioriniaina@gmail.com
                </a>
              </div>

              <div>
                <p className="mb-1 text-sm font-medium text-slate-500">
                  {t.phone}
                </p>
                <a
                  href="tel:+261380806430"
                  className="font-semibold text-blue-900 hover:underline"
                >
                  +261 38 08 064 30
                </a>
              </div>

            </div>
          </div>
        </section>

      </main>
    </>
  );
}
