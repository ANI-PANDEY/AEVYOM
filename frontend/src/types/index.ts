export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  telemetryLabel: string;
  telemetryValue: string;
  stage: 'discover' | 'engineer' | 'scale';
  deliverables: string[];
  stack: string[];
  workflowSteps: { step: string; label: string; detail: string }[];
}

export interface ProductItem {
  id: 'amazex' | 'sahajo';
  name: string;
  trademark: string;
  subtitle: string;
  description: string;
  accentHex: string;
  badge: string;
  ctaLabel: string;
  capabilities: string[];
  workflowPipeline: {
    id: string;
    title: string;
    metric: string;
    detail: string;
  }[];
}

export interface IndustryItem {
  id: string;
  name: string;
  shortDesc: string;
  kpi: string;
  blueprintTitle: string;
  pipeline: {
    node: string;
    role: string;
    latency: string;
  }[];
}

export interface InsightArticle {
  id: number;
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  summary: string;
  tags: string[];
  featured: boolean;
  content?: string;
}

export interface CaseStudy {
  id: number;
  slug: string;
  clientSector: string;
  headline: string;
  summary: string;
  tags: string[];
  metrics: { label: string; value: string; detail: string }[];
  beforeWorkflow: { step: string; title: string; detail: string }[];
  afterWorkflow: { step: string; title: string; detail: string }[];
  architectureStack: string[];
  content: string;
}

export interface SearchResultItem {
  id: string;
  title: string;
  description: string;
  category: string;
  href: string;
  meta?: string;
  slug?: string;
}

export type AppointmentFocus = 'amazex' | 'sahajo';
export type MeetingMode = 'Video Call' | 'Phone Call' | 'In-Person / Demo';

export interface AppointmentSlot {
  timeSlot: string;
  timezone: string;
  available: boolean;
}

export interface AppointmentRecord {
  id: number;
  bookingRef: string;
  focusArea: AppointmentFocus;
  focusLabel: string;
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  meetingMode: MeetingMode;
  appointmentDate: string;
  timeSlot: string;
  notes: string;
  status: 'confirmed' | 'rescheduled' | 'cancelled';
  createdAt: string;
}

export type ActiveModal =
  | { type: 'none' }
  | { type: 'search' }
  | { type: 'inquiry'; preselectedInterest?: string }
  | { type: 'consultation'; preselectedTopic?: string }
  | { type: 'appointment'; preselectedFocus?: AppointmentFocus }
  | { type: 'service'; service: ServiceItem }
  | { type: 'product'; product: ProductItem }
  | { type: 'case-study'; slug: string }
  | { type: 'insight'; slug: string }
  | { type: 'all-insights' }
  | { type: 'company'; section: 'about' | 'leadership' | 'careers' | 'news' | 'privacy' | 'terms' | 'cookies' };
