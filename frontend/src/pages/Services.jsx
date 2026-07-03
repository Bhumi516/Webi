import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import {
  Building2, Palette, ShoppingCart, Rocket, GraduationCap,
  UtensilsCrossed, HeartPulse, Calendar, AppWindow, RefreshCw, Wrench,
} from 'lucide-react';

const services = [
  { icon: Building2, title: 'Business Websites', desc: 'Professional websites that establish credibility and attract customers.' },
  { icon: Palette, title: 'Portfolio Websites', desc: 'Showcase your work beautifully with a stunning portfolio site.' },
  { icon: ShoppingCart, title: 'E-commerce Websites', desc: 'Online stores designed to convert visitors into buyers.' },
  { icon: Rocket, title: 'Landing Pages', desc: 'High-converting landing pages for campaigns and product launches.' },
  { icon: GraduationCap, title: 'Educational Websites', desc: 'Platforms for courses, schools, and learning management.' },
  { icon: UtensilsCrossed, title: 'Restaurant Websites', desc: 'Menus, reservations, and galleries for food businesses.' },
  { icon: HeartPulse, title: 'Healthcare Websites', desc: 'Trust-building sites for clinics, doctors, and wellness.' },
  { icon: Calendar, title: 'Booking Websites', desc: 'Appointment scheduling and booking systems.' },
  { icon: AppWindow, title: 'Custom Web Applications', desc: 'Tailored web apps to solve your unique business challenges.' },
  { icon: RefreshCw, title: 'Website Redesign', desc: 'Modernize your existing site with a fresh, updated look.' },
  { icon: Wrench, title: 'Website Maintenance', desc: 'Keep your website secure, updated, and running smoothly.' },
];

export default function Services() {
  return (
    <>
      <Seo
        title="Customize Websites — Services"
        description="Webi services to customize websites for your business: portfolios, e-commerce, landing pages, web apps, redesigns, and more."
        path="/services"
      />
      <section className="section-padding bg-gradient-to-b from-primary-50/50 to-white">
        <div className="container-max text-center">
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">Customize Websites — Our Services</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Webi offers a wide range of services to customize websites for your business.
            Every project is tailored — contact us to discuss your specific requirements.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="card flex flex-col">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100">
                  <service.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-600">{service.desc}</p>
                <Link
                  to="/start-project"
                  className="btn-outline mt-6 w-full text-center"
                >
                  Discuss Project
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
