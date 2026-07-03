import { Link } from 'react-router-dom';
import HeroIllustration from '../components/HeroIllustration';
import TrustSection from '../components/TrustSection';
import TestimonialsSection from '../components/TestimonialsSection';
import Seo from '../components/Seo';
import { SITE_NAME, SITE_URL } from '../config/site';
import { ArrowRight, CheckCircle } from 'lucide-react';

function getHomeJsonLd() {
  const base = SITE_URL || (typeof window !== 'undefined' ? window.location.origin : '');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: SITE_NAME,
        description: 'Web development agency that helps businesses customize websites tailored to their brand and goals.',
        url: base || undefined,
        logo: base ? `${base}/favicon.svg` : '/favicon.svg',
      },
      {
        '@type': 'WebSite',
        name: SITE_NAME,
        alternateName: 'Webi Customize Websites',
        description: 'Customize websites for your business with Webi.',
        url: base || undefined,
      },
      {
        '@type': 'ProfessionalService',
        name: SITE_NAME,
        description: 'Customize websites for businesses — custom web design, development, and ongoing support.',
        serviceType: 'Website customization and web development',
        areaServed: 'Worldwide',
      },
    ],
  };
}

const highlights = [
  'Custom designs tailored to your brand',
  'Mobile-friendly & responsive websites',
  'Secure development practices',
  'SEO-friendly coding',
  'Reliable ongoing support',
  'Transparent communication',
];

export default function Home() {
  return (
    <>
      <Seo
        description="Webi helps you customize websites for your business. Tell us your goals and get a professional, tailored website built for you."
        path="/"
        jsonLd={getHomeJsonLd()}
      />
      <section className="section-padding bg-gradient-to-b from-primary-50/50 to-white">
        <div className="container-max">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
                <span className="sr-only">Webi — </span>
                Customize Websites Built for{' '}
                <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                  Your Business
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-600">
                Webi helps you customize websites tailored to your brand. Tell us about your business,
                discuss your requirements directly with us, and receive a site designed for your goals.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/start-project" className="btn-primary">
                  Start Your Project
                  <ArrowRight size={18} className="ml-2" />
                </Link>
                <Link to="/portfolio" className="btn-secondary">
                  View Our Work
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Why Choose Webi?</h2>
              <p className="mt-4 text-slate-600">
                We focus on understanding your business first, then building a website
                that helps you achieve real results — not just a pretty design.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <CheckCircle size={20} className="mt-0.5 shrink-0 text-primary-600" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TrustSection />
      <TestimonialsSection />

      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-600">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready to Get Started?</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-100">
            Share your project requirements and we'll reach out to discuss your vision personally.
          </p>
          <Link to="/start-project" className="mt-8 inline-flex btn-secondary">
            Start Your Project
            <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>
    </>
  );
}
