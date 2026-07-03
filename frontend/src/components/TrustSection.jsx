import { Shield, Lock, Eye, HeartHandshake, RefreshCw, KeyRound, Globe } from 'lucide-react';

const trustItems = [
  { icon: Shield, title: 'Secure Website', desc: 'Your project details remain private and confidential.' },
  { icon: Lock, title: 'SSL Protected', desc: 'HTTPS encryption for all data transmission.' },
  { icon: Eye, title: 'No Hidden Pricing', desc: 'Every project is customized to your business needs.' },
  { icon: HeartHandshake, title: 'Confidential Handling', desc: 'Client information is protected at all times.' },
  { icon: RefreshCw, title: 'Regular Updates', desc: 'Project updates throughout development.' },
  { icon: KeyRound, title: 'Secure Authentication', desc: 'Secure login for client accounts.' },
  { icon: Globe, title: 'Trusted Process', desc: 'Professional and transparent workflow.' },
];

export default function TrustSection() {
  return (
    <section className="section-padding bg-slate-50">
      <div className="container-max">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Trust & Security</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            We take your privacy and security seriously. Your project is handled with
            professionalism and complete confidentiality.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {trustItems.map((item) => (
            <div key={item.title} className="card text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
                <item.icon className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
