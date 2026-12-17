export type Locale = "es" | "en";

export type PageKey = "home" | "background" | "publications" | "contact" | "notFound";

export interface SiteDictionary {
  locale: Locale;
  htmlLang: string;
  skipToContent: string;
  doctorName: string;
  specialtyShort: string;
  specialtyFull: string;
  nav: {
    ariaLabel: string;
    langSwitchLabel: string;
    home: string;
    background: string;
    publications: string;
    contact: string;
  };
  seo: Record<
    PageKey,
    {
      title: string;
      description: string;
    }
  >;
  dossier: {
    title: string;
    verifiedBadge: string;
    generalLabel: string;
    generalCode: string;
    generalMeta: string;
    specialtyLabel: string;
    specialtyCode: string;
    specialtyMeta: string;
    subspecialtyLabel: string;
    subspecialtyCode: string;
    subspecialtyMeta: string;
    boardLabel: string;
    boardValue: string;
  };
  home: {
    kicker: string;
    subtitleBeforeBuap: string;
    buap: string;
    subtitleBetweenBuapCmno: string;
    cmno: string;
    subtitleBetweenCmnoUdg: string;
    udg: string;
    subtitleAfterUdg: string;
    portraitAlt: string;
    primaryCta: string;
    secondaryCta: string;
    statsAria: string;
    stats: Array<{ value: string; label: string }>;
    portalKicker: string;
    portalTitle: string;
    portalDesc: string;
    previewCards: Array<{
      key: "background" | "publications";
      title: string;
      text: string;
      cta: string;
    }>;
    philosophyKicker: string;
    philosophyTitle: string;
    philosophyP1: string;
    philosophyP2: string;
    pillars: Array<{
      icon: "shield" | "users" | "heart";
      title: string;
      text: string;
    }>;
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
  };
  background: {
    breadcrumbCurrent: string;
    title: string;
    description: string;
    timelineKicker: string;
    timelineTitle: string;
    timelineDesc: string;
    timeline: Array<{
      period: string;
      status?: string;
      title: string;
      description: string;
      hospitalLabel?: string;
      hospitalValue?: string;
      universityLabel: string;
      universityValue: string;
      credentials?: string[];
    }>;
    institutionsKicker: string;
    institutionsTitle: string;
    institutionsDesc: string;
    institutions: Array<{
      logo: string;
      logoAlt: string;
      name: string;
      acronym: string;
      text: string;
    }>;
    languagesKicker: string;
    languagesTitle: string;
    languagesP1: string;
    languagesP2: string;
    competencies: Array<{
      icon: "globe" | "book" | "shield";
      title: string;
      text: string;
    }>;
    sepKicker: string;
    sepTitle: string;
    sepDesc: string;
    sepImgAlt: string;
    sepCta: string;
  };
  publications: {
    breadcrumbCurrent: string;
    title: string;
    description: string;
    sectionKicker: string;
    sectionTitle: string;
    sectionDesc: string;
    authorsLabel: string;
    journalLabel: string;
    readArticle: string;
    articles: Array<{
      category: string;
      title: string;
      authors: string;
      journal: string;
      summary: string;
      url: string;
    }>;
  };
  contact: {
    breadcrumbCurrent: string;
    title: string;
    description: string;
    infoTitle: string;
    infoIntro: string;
    items: Array<{
      icon: "building" | "briefcase" | "globe" | "file" | "shield";
      label: string;
      value: string;
    }>;
    linkedinTitle: string;
    linkedinText: string;
    linkedinCta: string;
    disclaimerTitle: string;
    disclaimerText: string;
    privacyTitle: string;
    privacyText: string;
  };
  notFound: {
    title: string;
    description: string;
    homeCta: string;
    contactCta: string;
    alsoVisit: string;
  };
  footer: {
    bio: string;
    navTitle: string;
    credentialsTitle: string;
    credentials: string[];
    rights: string;
    disclaimer: string;
    disclaimerPublications: string;
  };
}
