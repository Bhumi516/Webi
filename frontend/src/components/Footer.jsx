import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container-max section-padding">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary-600 to-accent-600">
                <span className="text-lg font-bold text-white">W</span>
              </div>
              <span className="text-xl font-bold text-slate-900">Webi</span>
            </div>
            <p className="mt-4 max-w-md text-sm text-slate-600">
              Custom websites built for your business. We design, develop, and deliver
              professional web solutions tailored to your goals.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li><Link to="/about" className="hover:text-primary-600">About Us</Link></li>
              <li><Link to="/services" className="hover:text-primary-600">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-primary-600">Portfolio</Link></li>
              <li><Link to="/start-project" className="hover:text-primary-600">Start Project</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-primary-600" />
                bhumi.bhadre5@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-primary-600" />
                7350XXXXXX
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-primary-600" />
                123 Web Street, Digital City
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Webi. All rights reserved. No pricing displayed — every project is customized.</p>
        </div>
      </div>
    </footer>
  );
}
