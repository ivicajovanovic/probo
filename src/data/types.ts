export type NavLink = {
  label: string;
  href: string;
};

export type TimelineEvent = {
  year: string;
  title: string;
  paragraphs: string[];
};

export type TechniqueStep = {
  number: string;
  title: string;
  body: string;
};

export type Material = {
  name: string;
  description: string;
};

export type Artist = {
  name: string;
  image: string;
  alt: string;
  description: string;
};

export type SocialLink = {
  initials: string;
  label: string;
  href: string;
};

export type SiteContent = {
  siteName: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  footer: string;
  nav: NavLink[];
  timeline: TimelineEvent[];
  steps: TechniqueStep[];
  materials: Material[];
  artists: Artist[];
  social: SocialLink[];
};
