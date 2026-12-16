export type PlanTier = 'profissional' | 'premium';
export type CmsTheme = 'light' | 'dark';

export type ProfissionalModuleId =
  | 'overview'
  | 'editor'
  | 'photos'
  | 'services'
  | 'contact'
  | 'settings'
  | 'appearance'
  | 'profile';

export type PremiumModuleId =
  | 'products'
  | 'categories'
  | 'videos'
  | 'pages'
  | 'leads'
  | 'history'
  | 'reports';

export type ModuleId = ProfissionalModuleId | PremiumModuleId;

export type SidebarGroupId = 'gerenciamento' | 'configuracoes' | 'premium';

export interface CmsModuleDefinition {
  id: ModuleId;
  label: string;
  tier: PlanTier;
  group: SidebarGroupId;
}

export interface CmsTexts {
  heroEyebrow: string;
  heroHeadline: string;
  heroHighlight: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  aboutTitle: string;
  aboutLead: string;
  aboutBody: string;
  bookingTitle: string;
  bookingSubtitle: string;
  footerSummary: string;
}

export interface CmsPhoto {
  id: string;
  title: string;
  caption: string;
  alt: string;
  category: 'Clientes em prática' | 'Aparelhos & Estúdio' | 'Equipe';
  src: string;
  visible: boolean;
  isLocalUpload?: boolean;
}

export interface CmsService {
  id: string;
  name: string;
  categoryId: string;
  focusLabel: string;
  summary: string;
  approach: string;
  sessionInfo: string;
  bookingTemplate: string;
  image: string;
  active: boolean;
  featured: boolean;
  isIllustrative?: boolean;
}

export type BannerTone = 'turquoise' | 'rose' | 'deep';

export interface CmsBanner {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaTarget: string;
  tone: BannerTone;
  active: boolean;
  placement: 'Topo do site' | 'Entre seções';
}

export interface CmsContactInfo {
  clinicName: string;
  tagline: string;
  streetAddress: string;
  cityState: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  hoursNote: string;
  directGreeting: string;
  mapsUrl: string;
}

export interface CmsSocialLink {
  id: string;
  network: 'Instagram' | 'WhatsApp' | 'YouTube' | 'Facebook' | 'TikTok';
  handle: string;
  url: string;
  active: boolean;
}

export interface CmsCategory {
  id: string;
  name: string;
  description: string;
  accent: 'turquoise' | 'rose' | 'deep';
}

export interface CmsProduct {
  id: string;
  name: string;
  categoryId: string;
  priceCents: number;
  description: string;
  availability: 'Disponível' | 'Sob encomenda' | 'Indisponível';
  image: string;
  active: boolean;
  isDemoExample: boolean;
}

export interface CmsVideo {
  id: string;
  title: string;
  categoryId: string;
  url: string;
  description: string;
  autoplayOnScroll: boolean;
  active: boolean;
  sourceType: 'mp4' | 'youtube' | 'vimeo' | 'link';
}

export interface CmsPage {
  id: string;
  title: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  status: 'Publicada' | 'Rascunho';
  showBanner: boolean;
  showServices: boolean;
  showVideos: boolean;
  updatedAt: string;
}

export type LeadStatus = 'Novo' | 'Em atendimento' | 'Respondido' | 'Arquivado';

export interface CmsLead {
  id: string;
  name: string;
  phone: string;
  serviceName: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  status: LeadStatus;
  internalNote: string;
  createdAt: string;
  isDemoExample: boolean;
}

export interface CmsHistoryEntry {
  id: string;
  timestamp: string;
  moduleLabel: string;
  action: string;
  author: string;
  details: string;
  snapshot?: CmsPublishableContent;
}

export interface CmsDraft {
  id: string;
  name: string;
  createdAt: string;
  note: string;
  content: CmsPublishableContent;
}

export interface CmsAppearance {
  accentPreference: 'turquoise' | 'rose';
  heroOverlayOpacity: 'suave' | 'equilibrado';
  showWelcomeBadge: boolean;
  showClinicMapPreview: boolean;
}

export interface CmsPublishableContent {
  texts: CmsTexts;
  photos: CmsPhoto[];
  services: CmsService[];
  banners: CmsBanner[];
  contact: CmsContactInfo;
  socials: CmsSocialLink[];
  categories: CmsCategory[];
  products: CmsProduct[];
  videos: CmsVideo[];
  pages: CmsPage[];
  appearance: CmsAppearance;
}

export interface CmsAppState {
  plan: PlanTier;
  working: CmsPublishableContent;
  published: CmsPublishableContent;
  leads: CmsLead[];
  history: CmsHistoryEntry[];
  drafts: CmsDraft[];
  lastSavedAt: string | null;
  lastPublishedAt: string | null;
}

export interface ToastItem {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}
