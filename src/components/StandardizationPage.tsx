import { useEffect } from 'react';
import { ArrowRight, MessageCircle, CheckCircle2, ShieldAlert, Sparkles, MapPin, Truck, ChevronRight, HelpCircle } from 'lucide-react';
import { Reveal } from './Reveal';
import { BUSINESS } from '@/data/content';
import { scrollToId } from '@/lib/scroll';

const PRODUCTS = [
  'Spices and masalas',
  'Sauces and ketchups',
  'Snacks and namkeens',
  'Confectionery',
  'Sweets and savouries',
  'Dairy',
  'Ready-to-eat (RTE)',
  'Ready-to-cook (RTC)',
  'Ready-to-drink (RTD)',
];

const STEPS = [
  {
    step: '1',
    title: 'Discuss your product and what you want to improve.',
    desc: 'Arrange a non-disclosure agreement before sharing sensitive details.',
  },
  {
    step: '2',
    title: 'Review your existing recipe and process.',
    desc: 'Technical assessment of ingredient functionality, proportions, and preparation methods.',
  },
  {
    step: '3',
    title: 'Conduct trials and sensory evaluation.',
    desc: 'Controlled experimental batches, organoleptic testing, and recipe refinement.',
  },
  {
    step: '4',
    title: 'Prepare the standardized procedure and hand over the agreed documents.',
    desc: 'Clear, repeatable SOPs, batch calculation sheets, and implementation guidance.',
  },
];

const DELIVERABLES = [
  'A lab-scale standardized procedure',
  'Standard Operating Procedures (SOPs)',
  'A formulation sheet',
  'A sensory evaluation report',
];

interface StandardizationPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

export function StandardizationPage({ onNavigateHome }: StandardizationPageProps) {
  // Update document title, meta description, and canonical on mount
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Food Product Standardization for Small Businesses | FoodNova Consulting';
    
    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'FoodNova Consulting helps home-based and small food businesses standardize existing recipes and processes. Small batches and home-scale products are welcome.'
      );
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical ? canonical.getAttribute('href') : '';
    if (canonical) {
      canonical.setAttribute('href', 'https://www.foodnovaconsulting.in/food-product-standardization/');
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      if (canonical && prevCanonical) {
        canonical.setAttribute('href', prevCanonical);
      }
    };
  }, []);

  // Proposed link without prefilled message in preview as requested: https://wa.me/919345417620
  const whatsappUrl = 'https://wa.me/919345417620';

  return (
    <article className="pt-24 lg:pt-32 pb-20 bg-ivory">
      {/* Breadcrumb / Top Back navigation */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mb-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-light">
          <button
            onClick={() => onNavigateHome('top')}
            className="hover:text-mint-600 transition-colors"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button
            onClick={() => onNavigateHome('services')}
            className="hover:text-mint-600 transition-colors"
          >
            Services
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-navy font-semibold truncate">Food Product Standardization</span>
        </nav>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-16">
        {/* Header & Opening Paragraph */}
        <Reveal>
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mint-50 border border-mint-200/80">
              <Sparkles className="w-4 h-4 text-mint-600" />
              <span className="text-xs font-semibold tracking-wide text-mint-700 uppercase">
                Specialized Service
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight">
              Food product standardization for small food businesses
            </h1>
            <p className="text-base sm:text-lg text-slate leading-relaxed">
              Already selling a food product and looking for a more consistent way to make it? FoodNova Consulting helps home-based and small food businesses review their recipes and processes and document a repeatable way to make their products. Small batches and home-scale products are welcome.
            </p>

            {/* Primary Top WhatsApp Button as instructed */}
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] text-white px-7 py-3.5 text-sm sm:text-base font-semibold shadow-lg shadow-[#25D366]/25 hover:bg-[#20bd5a] hover:scale-[1.02] transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                Discuss your product on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        {/* Products We Work With */}
        <Reveal>
          <section className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-navy/8 shadow-sm space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
              Products we work with
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {PRODUCTS.map((prod) => (
                <div
                  key={prod}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-ivory border border-navy/5"
                >
                  <div className="w-2 h-2 rounded-full bg-mint-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-navy">{prod}</span>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* How a project works */}
        <Reveal>
          <section className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
              How a project works
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
              {STEPS.map((s) => (
                <div
                  key={s.step}
                  className="bg-white rounded-2xl p-6 border border-navy/8 relative overflow-hidden"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-navy text-mint-400 font-display font-bold text-sm">
                      {s.step}
                    </span>
                    <h3 className="font-display text-base font-bold text-navy leading-snug">
                      {s.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-light leading-relaxed pl-11">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* What you receive & Project Parameters */}
        <Reveal>
          <section className="bg-sage/50 rounded-3xl p-6 sm:p-8 lg:p-10 border border-mint-200/80 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
              What you receive
            </h2>
            <p className="text-sm sm:text-base text-slate leading-relaxed">
              A lab-scale standardized procedure, standard operating procedures, a formulation sheet and a sensory evaluation report. Other deliverables can be discussed on request. One variant includes 10 trials. Initial formulation batches take 15 to 90 days, depending on the project.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {DELIVERABLES.map((del) => (
                <div key={del} className="flex items-start gap-2.5 bg-white/90 rounded-xl p-3.5 border border-navy/5">
                  <CheckCircle2 className="w-5 h-5 text-mint-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-navy">{del}</span>
                </div>
              ))}
            </div>

            {/* Example block */}
            <div className="rounded-2xl bg-white p-5 sm:p-6 border-l-4 border-mint-500 shadow-sm mt-6">
              <p className="text-xs uppercase font-bold text-mint-700 tracking-wider mb-1">
                Example: standardizing a spice blend or masala
              </p>
              <p className="text-sm sm:text-base text-navy/90 leading-relaxed">
                If your masala comes out differently from batch to batch, FoodNova can review your existing recipe and preparation steps, run trials, and document the agreed method. The handover includes a formulation sheet, a lab-scale procedure, standard operating procedures and a sensory evaluation report.
              </p>
            </div>

            {/* Geographic Coverage */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-navy/10">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-mint-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-navy">Local Consultations & Site Visits</h3>
                  <p className="text-xs text-slate mt-0.5 leading-relaxed">
                    FoodNova visits customers in the Erode and Namakkal districts.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-mint-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-navy">Pan-India Courier Development</h3>
                  <p className="text-xs text-slate mt-0.5 leading-relaxed">
                    Courier-based food product development across India for trial samples and formulation batches.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Common Questions & Queries */}
        <Reveal>
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-navy">
              Common Questions
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-navy/8">
                <h3 className="font-display text-base font-bold text-navy flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-mint-600" />
                  Can I see examples of previous work?
                </h3>
                <p className="text-sm text-slate mt-2 leading-relaxed">
                  Ask us about our portfolio and relevant examples during your first conversation.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-navy/8">
                <h3 className="font-display text-base font-bold text-navy flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-mint-600" />
                  Can I ask about raw material suppliers?
                </h3>
                <p className="text-sm text-slate mt-2 leading-relaxed">
                  You can discuss your raw material needs and supplier questions with us.
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Final CTA / Closing WhatsApp Section as instructed */}
        <Reveal>
          <section className="rounded-3xl bg-navy text-white p-8 sm:p-10 lg:p-12 relative overflow-hidden space-y-8">
            <div className="absolute top-0 right-0 w-80 h-80 bg-mint-400/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid lg:grid-cols-12 gap-8 items-center relative">
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-3">
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                    Discuss your product on WhatsApp
                  </h2>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                    Tell us your product category, your current stage and what you’d like to improve. Share recipes and other sensitive details after a non-disclosure agreement is arranged.
                  </p>
                </div>

                <div className="pt-1 flex flex-col sm:flex-row items-center gap-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] text-white px-8 py-4 text-base font-bold shadow-xl shadow-[#25D366]/30 hover:bg-[#20bd5a] hover:scale-[1.02] transition-all"
                  >
                    <MessageCircle className="w-5 h-5 fill-white" />
                    Discuss your product on WhatsApp
                  </a>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-4 text-sm font-semibold text-white hover:bg-white/15 transition-all"
                  >
                    Or Send Email Enquiry
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-white/10 border border-white/15 p-6 space-y-2.5">
                <h3 className="font-display text-base sm:text-lg font-bold text-mint-400">
                  What to bring to the first conversation
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  Tell us what you make, what varies from batch to batch, and roughly how much you make now. If you’re planning larger batches, tell us the size you have in mind. Share the full recipe only after a non-disclosure agreement is arranged.
                </p>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </article>
  );
}
