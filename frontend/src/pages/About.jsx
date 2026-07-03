import { Target, Code, Users, Award } from 'lucide-react';
import Seo from '../components/Seo';

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    desc: 'To help businesses succeed online by creating custom websites that reflect their unique identity and drive real results.',
  },
  {
    icon: Code,
    title: 'What We Build',
    desc: 'From business websites and portfolios to e-commerce stores and custom web applications — every project is built from scratch for your needs.',
  },
  {
    icon: Users,
    title: 'Who We Are',
    desc: 'A dedicated web development team passionate about clean code, beautiful design, and meaningful client relationships.',
  },
  {
    icon: Award,
    title: 'Why Choose Us',
    desc: 'We combine technical expertise with personal attention. No templates, no hidden fees — just honest collaboration and quality work.',
  },
];

const features = [
  { title: 'Custom Designs', desc: 'Unique designs crafted for your brand identity.' },
  { title: 'Mobile-Friendly', desc: 'Responsive websites that work on every device.' },
  { title: 'Secure Development', desc: 'Best practices for security and data protection.' },
  { title: 'SEO-Friendly', desc: 'Clean, semantic code optimized for search engines.' },
  { title: 'Reliable Support', desc: 'Ongoing assistance after your site goes live.' },
  { title: 'Transparent Communication', desc: 'Direct communication throughout your project.' },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Webi"
        description="Learn about Webi — a web development agency that helps businesses customize websites tailored to their brand and goals."
        path="/about"
      />
      <section className="section-padding bg-gradient-to-b from-primary-50/50 to-white">
        <div className="container-max text-center">
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">About Webi</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Webi is a web development agency focused on helping businesses customize websites
            that drive growth. Every project starts with a conversation.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="grid gap-8 md:grid-cols-2">
            {values.map((item) => (
              <div key={item.title} className="card">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100">
                  <item.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-max">
          <h2 className="text-center text-3xl font-bold text-slate-900">What Sets Us Apart</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((item) => (
              <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
