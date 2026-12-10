export type IconName =
  | "chart"
  | "shield"
  | "users"
  | "bolt"
  | "headphones"
  | "coins"
  | "rocket"
  | "document"
  | "trophy"
  | "user"
  | "phone"
  | "mail"
  | "pin"
  | "check"
  | "clock"
  | "target"
  | "globe"
  | "leaf"
  | "lock";
export interface LinkData {
  label: string;
  href: string;
}
export interface HeadingData {
  eyebrow: string;
  title: string;
  highlight: string;
  description?: string;
}
export interface FeatureData {
  icon: IconName;
  title: string;
  description: string;
}
export interface SiteData {
  name: string;
  title: string;
  description: string;
  phone: string;
  phoneHref: string;
  email: string;
  address: string;
  hours: string;
  tagline: string;
  previewNotice: string;
}
export interface TopbarData {
  tagline: string;
  location: string;
}
export interface HeaderData {
  links: LinkData[];
  moreLinks: LinkData[];
  cta: LinkData;
}
export interface FooterData {
  quickLinks: LinkData[];
  copyright: string;
}
export interface HeroData {
  footnote: string;
  principles: string[];
  cardLabel: string;
  stackedTitle: boolean;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  primary: LinkData;
  secondary: LinkData;
  image: string;
  metric: string;
  metricLabel: string;
}
export interface AboutData extends HeadingData {
  image: string;
  secondaryImage: string;
  experience: string;
  experienceLabel: string;
  stats: FeatureData[];
  cta: LinkData;
}
export interface ServiceData {
  slug: string;
  icon: IconName;
  title: string;
  description: string;
  image: string;
  overview: string;
  features: FeatureData[];
  benefits: string[];
}
export interface ServicesData extends HeadingData {
  items: ServiceData[];
}
export interface WhyChooseData extends HeadingData {
  items: FeatureData[];
  image: string;
  cta: LinkData;
}
export interface StepsData extends HeadingData {
  items: FeatureData[];
}
export interface CtaData extends HeadingData {
  primary: LinkData;
  secondary: LinkData;
}
export interface TestimonialData {
  name: string;
  role: string;
  quote: string;
  image: string;
}
export interface TestimonialsData extends HeadingData {
  items: TestimonialData[];
  demoLabel: string;
}
export interface ArticleSection {
  title: string;
  text: string;
}
export interface PostData {
  slug: string;
  title: string;
  category: string;
  date: string;
  day: string;
  month: string;
  image: string;
  excerpt: string;
  readTime: string;
  author: string;
  intro: string;
  sections: ArticleSection[];
  takeaways: string[];
}
export interface BlogData extends HeadingData {
  items: PostData[];
  categories: string[];
}
export interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string;
}
export interface TeamData extends HeadingData {
  items: TeamMember[];
  demoLabel: string;
}
export interface ValuesData extends HeadingData {
  items: FeatureData[];
}
export interface FormDataContent {
  title: string;
  description: string;
  nameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  serviceLabel: string;
  investmentLabel: string;
  investmentTypes: string[];
  messageLabel: string;
  messagePlaceholder: string;
  consent: string;
  submitLabel: string;
  emailNote: string;
  readyTitle: string;
  readyDescription: string;
}
export interface ContactData extends HeadingData {
  features: FeatureData[];
  form: FormDataContent;
  infoTitle: string;
  infoHighlight: string;
  infoDescription: string;
  locationTitle: string;
  locationDescription: string;
  mapUrl: string;
  directionsUrl: string;
}
export interface EnquiryData extends HeadingData {
  features: FeatureData[];
  benefitsHeading: HeadingData;
  benefits: FeatureData[];
  form: FormDataContent;
}
export interface FaqData extends HeadingData {
  items: { question: string; answer: string }[];
}
export interface Variant<T> {
  variants: Record<string, T>;
}
export interface Sections {
  Topbar: Variant<TopbarData>;
  Site: Variant<SiteData>;
  Header: Variant<HeaderData>;
  Footer: Variant<FooterData>;
  Hero: Variant<HeroData>;
  About: Variant<AboutData>;
  Services: Variant<ServicesData>;
  WhyChooseUs: Variant<WhyChooseData>;
  HowItWorks: Variant<StepsData>;
  CTA: Variant<CtaData>;
  Testimonials: Variant<TestimonialsData>;
  Blog: Variant<BlogData>;
  Team: Variant<TeamData>;
  Values: Variant<ValuesData>;
  Contact: Variant<ContactData>;
  Enquiry: Variant<EnquiryData>;
  FAQ: Variant<FaqData>;
}
export type SectionKey = Exclude<
  keyof Sections,
  "Site" | "Topbar" | "Header" | "Footer"
>;
export type PageKey =
  | "home"
  | "about"
  | "team"
  | "testimonials"
  | "services"
  | "services-details"
  | "blog"
  | "blog-details"
  | "enquire-now"
  | "contact";
export interface PageData {
  title: string;
  description: string;
  components: { key: SectionKey; component: string }[];
}
export interface ContentDocument {
  Finora: {
    templateComponents: {
      "template-1": {
        shared: Record<string, string>;
        pages: Record<PageKey, PageData>;
      };
    };
    sections: Sections;
  };
}
