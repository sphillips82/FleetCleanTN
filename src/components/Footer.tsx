import { Truck, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { services } from '../data/services';
import { locations } from '../data/locations';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div>
            <div className="mb-6">
              <img src="/fleetcleantn(logo_no_backdrop).png" alt="FleetClean TN" width={144} height={96} className="h-24 w-auto object-contain" />
            </div>
            <p className="text-gray-400 leading-relaxed">
              Locally owned, owner-operated fleet washing for Nashville businesses.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="hover:text-blue-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="/service-areas/" className="hover:text-blue-400 transition-colors">
                  Service Areas
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-blue-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-blue-400 transition-colors">
                  Get Quote
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-blue-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={`/${s.slug}/`} className="hover:text-blue-400 transition-colors">
                    {s.navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Service Areas</h3>
            <ul className="space-y-3">
              <li>
                <a href="/service-areas/" className="hover:text-blue-400 transition-colors">
                  All Service Areas
                </a>
              </li>
              {locations.map((l) => (
                <li key={l.slug}>
                  <a href={`/${l.slug}/`} className="hover:text-blue-400 transition-colors">
                    {l.cityName}, TN
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+16292099274" className="hover:text-blue-400 transition-colors">
                    (629) 209-9274
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <a href="mailto:sales@getfleetcleantn.com" className="hover:text-blue-400 transition-colors break-all">
                    sales@getfleetcleantn.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  Nashville, TN<br />and surrounding areas
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              © {currentYear} FleetCleanTN. Locally Owned & Operated. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-blue-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
