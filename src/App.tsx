import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { IntroductionSection } from '@/components/IntroductionSection';
import { AboutSection } from '@/components/AboutSection';
import { ServicesSection } from '@/components/ServicesSection';
import { AudienceSection } from '@/components/AudienceSection';
import { ProjectPortfolio } from '@/components/ProjectPortfolio';
import { TestimonialSection } from '@/components/TestimonialSection';
import { ProductBrandsSection } from '@/components/ProductBrandsSection';
import { FounderSection } from '@/components/FounderSection';
import { CertificationsSection } from '@/components/CertificationsSection';
import { WhyFoodNovaSection } from '@/components/WhyFoodNovaSection';
import { SocialLinksSection } from '@/components/SocialLinksSection';
import { FAQSection } from '@/components/FAQSection';
import { ContactSection } from '@/components/ContactSection';
import { PrivacyPolicySection } from '@/components/PrivacyPolicySection';
import { StandardizationPage } from '@/components/StandardizationPage';
import { Footer } from '@/components/Footer';
import { WhatsAppFloatingButton } from '@/components/WhatsAppFloatingButton';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { NotFoundPage } from '@/components/NotFoundPage';
import { useSmoothAnchorLinks } from '@/lib/scroll';

type Page = 'home' | 'privacy' | 'standardization' | '404';

function App() {
  const [page, setPage] = useState<Page>('home');
  useSmoothAnchorLinks();

  useEffect(() => {
    const handleNavigation = () => {
      const hash = window.location.hash.toLowerCase();
      const pathname = window.location.pathname.toLowerCase();

      if (
        pathname === '/food-product-standardization' ||
        pathname === '/food-product-standardization/' ||
        hash === '#/food-product-standardization' ||
        hash === '#food-product-standardization'
      ) {
        setPage('standardization');
        window.scrollTo({ top: 0 });
      } else if (
        pathname === '/privacy' ||
        pathname === '/privacy/' ||
        hash === '#/privacy' ||
        hash === '#privacy'
      ) {
        setPage('privacy');
        window.scrollTo({ top: 0 });
      } else if (pathname === '/404' || pathname === '/404/' || hash === '#/404') {
        setPage('404');
      } else if (
        pathname === '/' ||
        pathname === '' ||
        hash === '' ||
        hash === '#' ||
        hash === '#top' ||
        hash.startsWith('#')
      ) {
        setPage('home');
        if (hash === '#top' || (!hash && pathname === '/')) {
          window.scrollTo({ top: 0 });
        }
      } else {
        setPage('404');
      }
    };

    handleNavigation();
    window.addEventListener('hashchange', handleNavigation);
    window.addEventListener('popstate', handleNavigation);
    return () => {
      window.removeEventListener('hashchange', handleNavigation);
      window.removeEventListener('popstate', handleNavigation);
    };
  }, []);

  const goHome = (sectionId?: string) => {
    window.history.pushState({}, '', sectionId && sectionId !== 'top' ? `/#${sectionId}` : '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
    if (!sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (page === '404') {
    return <NotFoundPage onHome={goHome} />;
  }

  return (
    <div className="min-h-screen bg-ivory">
      <Header />
      <main>
        {page === 'standardization' ? (
          <StandardizationPage onNavigateHome={goHome} />
        ) : page === 'privacy' ? (
          <>
            <div className="pt-16 lg:pt-20" />
            <PrivacyPolicySection />
          </>
        ) : (
          <>
            <HeroSection />
            <IntroductionSection />
            <AboutSection />
            <ServicesSection />
            <AudienceSection />
            <ProjectPortfolio />
            <TestimonialSection />
            {/* <ProductBrandsSection /> */}
            <FounderSection />
            <CertificationsSection />
            <WhyFoodNovaSection />
            <SocialLinksSection />
            <FAQSection />
            <ContactSection />
          </>
        )}
      </main>
      <Footer />
      <ScrollToTopButton />
      <WhatsAppFloatingButton />
    </div>
  );
}

export default App;
