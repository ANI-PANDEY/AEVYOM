import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroArchitecture } from './components/HeroArchitecture';
import { TrustMetrics } from './components/TrustMetrics';
import { ServicesSection } from './components/ServicesSection';
import { ProductsSection } from './components/ProductsSection';
import { IndustriesSection } from './components/IndustriesSection';
import { ComparisonSection } from './components/ComparisonSection';
import { CaseStudyBanner } from './components/CaseStudyBanner';
import { InsightsSection } from './components/InsightsSection';
import { ConversionBanner } from './components/ConversionBanner';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';
import { AmazexPage } from './components/AmazexPage';
import { SahajoPage } from './components/SahajoPage';
import { FooterDetailPage } from './components/FooterDetailPage';
import { api } from './lib/api';
import { useAppRouter } from './lib/router';
import type { ActiveModal, InsightArticle } from './types';

const FALLBACK_INSIGHTS: InsightArticle[] = [
  {
    id: 1,
    slug: 'the-rise-of-ai-agents-in-enterprise-operations',
    title: 'The Rise of AI Agents in Enterprise Operations',
    category: 'AI Architecture',
    publishedAt: 'Nov 28, 2026',
    readTime: '6 min read',
    author: { name: 'Arjun Mehta', role: 'Principal AI Systems Architect' },
    summary:
      'How deterministic tool-use, organizational memory graphs, and human-in-the-loop guardrails are transforming autonomous enterprise workflows.',
    tags: ['AI Agents', 'Enterprise OS'],
    featured: true,
  },
  {
    id: 2,
    slug: 'modernizing-inventory-and-warehouse-operations-with-ai',
    title: 'Modernizing Inventory and Warehouse Operations with AI',
    category: 'Supply Chain & Ops',
    publishedAt: 'Nov 20, 2026',
    readTime: '5 min read',
    author: { name: 'Priya Nair', role: 'VP of Platform Engineering' },
    summary:
      'Replacing batch nightly syncs with event-driven inventory ledgers, demand forecasting models, and sub-50ms edge POS reconciliation.',
    tags: ['Inventory AI', 'Sahajo'],
    featured: true,
  },
  {
    id: 3,
    slug: 'building-scalable-and-secure-saas-platforms-in-the-ai-era',
    title: 'Building Scalable and Secure SaaS Platforms in the AI Era',
    category: 'Cloud & Security',
    publishedAt: 'Nov 12, 2026',
    readTime: '7 min read',
    author: { name: 'Vikram Rao', role: 'Head of Cloud & Security' },
    summary:
      'Designing multi-tenant isolation, zero-trust API gateways, and cost-predictable AI inference pipelines for enterprise SaaS.',
    tags: ['Cloud Native', 'Zero Trust'],
    featured: true,
  },
];

export default function App() {
  const { route, navigate } = useAppRouter();
  const [modal, setModal] = useState<ActiveModal>({ type: 'none' });
  const [insights, setInsights] = useState<InsightArticle[]>(FALLBACK_INSIGHTS);
  const [insightsLoading, setInsightsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .getInsights()
      .then((res) => {
        if (active && res.insights.length > 0) {
          setInsights(res.insights);
        }
      })
      .catch(() => {
        // Fallback insights remain active if backend is not yet started
      })
      .finally(() => {
        if (active) setInsightsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const isDetailRoute =
    route.startsWith('/services/') ||
    route.startsWith('/industries/') ||
    route.startsWith('/company/') ||
    route.startsWith('/legal/');

  return (
    <>
      {route === '/products/amazex' ? (
        <AmazexPage
          onNavigate={navigate}
          onBookAppointment={(focus) => setModal({ type: 'appointment', preselectedFocus: focus })}
          onRequestDemo={(interest) =>
            setModal({ type: 'inquiry', preselectedInterest: interest })
          }
        />
      ) : route === '/products/sahajo' ? (
        <SahajoPage
          onNavigate={navigate}
          onBookAppointment={(focus) => setModal({ type: 'appointment', preselectedFocus: focus })}
          onRequestDemo={(interest) =>
            setModal({ type: 'inquiry', preselectedInterest: interest })
          }
        />
      ) : isDetailRoute ? (
        <FooterDetailPage
          route={route}
          onNavigate={navigate}
          onOpenInquiry={(interest) => setModal({ type: 'inquiry', preselectedInterest: interest })}
          onBookAppointment={() => setModal({ type: 'appointment' })}
        />
      ) : (
        <div className="min-h-screen flex flex-col bg-[#F8F6F0] dark:bg-[#07090F] text-[#0B0F17] dark:text-[#F8FAFC] transition-colors">
          <Navbar onOpenModal={setModal} onNavigate={navigate} />

          <main className="flex-1">
            <HeroArchitecture
              onExploreServices={() => scrollToSection('services')}
              onExploreProducts={() => scrollToSection('products')}
            />

            <TrustMetrics />

            <ServicesSection
              onSelectService={(service) => setModal({ type: 'service', service })}
            />

            <ProductsSection
              onExploreProduct={(productId) =>
                navigate(productId === 'amazex' ? '/products/amazex' : '/products/sahajo')
              }
              onBookAppointment={(focus) =>
                setModal({ type: 'appointment', preselectedFocus: focus })
              }
            />

            <IndustriesSection
              onConsultIndustry={(industryName) =>
                setModal({
                  type: 'consultation',
                  preselectedTopic: `${industryName} Architecture & Solutions`,
                })
              }
            />

            <ComparisonSection
              onBookArchitectureReview={() =>
                setModal({
                  type: 'consultation',
                  preselectedTopic: 'AEVYOM Architecture & Modernization Audit',
                })
              }
            />

            <CaseStudyBanner
              onReadCaseStudy={(slug) => setModal({ type: 'case-study', slug })}
              onExploreWhoWeAre={() => setModal({ type: 'company', section: 'about' })}
              onBookStrategyCall={() => setModal({ type: 'appointment' })}
              onNavigate={navigate}
            />

            <InsightsSection
              insights={insights}
              loading={insightsLoading}
              onSelectInsight={(slug) => setModal({ type: 'insight', slug })}
              onViewAllInsights={() => setModal({ type: 'all-insights' })}
            />

            <ConversionBanner
              onGetInTouch={() => setModal({ type: 'inquiry' })}
              onScheduleCall={() => setModal({ type: 'appointment' })}
            />
          </main>

          <Footer onOpenModal={setModal} onNavigate={navigate} />
        </div>
      )}

      <Modals
        modal={modal}
        insights={insights}
        onClose={() => setModal({ type: 'none' })}
        onOpenModal={setModal}
        onNavigate={navigate}
      />
    </>
  );
}
