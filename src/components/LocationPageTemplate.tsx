import { Link } from 'react-router';
import { Phone, MapPin, CheckCircle, ChevronRight } from 'lucide-react';
import type { LocationData } from '../data/locations';
import { locations } from '../data/locations';
import { services } from '../data/services';

interface Props {
  location: LocationData;
}

export default function LocationPageTemplate({ location }: Props) {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const otherLocations = locations.filter((l) => l.slug !== location.slug);
  const relevantServices = services.filter((s) =>
    ['mobile-fleet-washing', 'recurring-fleet-washing', 'commercial-truck-washing'].includes(s.slug)
  );

  return (
    <div className="min-h-screen bg-white">
      <header className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
        <nav className="relative z-10 container mx-auto px-6 py-6" aria-label="Main navigation">
          <div className="flex items-center justify-between">
            <Link to="/" className="hover:opacity-90 transition-opacity">
              <img
                src="/fleetcleantn(logo_no_backdrop).png"
                alt="Fleet Clean TN logo"
                width={48}
                height={48}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <a
              href="tel:+16292099274"
              className="hidden md:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-2.5 rounded-lg transition-colors font-medium"
              aria-label="Call FleetCleanTN at 629-209-9274"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </nav>

        <div className="relative z-10 container mx-auto px-6 py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
              <li><Link to="/service-areas/" className="hover:text-blue-400 transition-colors">Service Areas</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
              <li aria-current="page" className="text-blue-400">{location.cityName}, TN</li>
            </ol>
          </nav>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight max-w-4xl">
            {location.h1}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl leading-relaxed mb-8">
            {location.schemaDescription}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={scrollToContact}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:scale-105 shadow-lg shadow-blue-600/50"
            >
              Request a Free Quote
            </button>
            <a
              href="tel:+16292099274"
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              (629) 209-9274
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            {location.intro.map((para, i) => (
              <p key={i} className="text-lg text-gray-700 leading-relaxed mb-6">{para}</p>
            ))}
            <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-4">
              <MapPin className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <p className="text-gray-700 leading-relaxed">{location.localNotes}</p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
              Who We Serve in {location.cityName}
            </h2>
            <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
              Commercial fleets we wash on-site in {location.cityName} and {location.region}
            </p>
            <ul className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {location.localCustomerTypes.map((c, i) => (
                <li key={i} className="flex items-start gap-3 bg-white rounded-xl p-5 border border-gray-100">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Fleet Washing Services Available in {location.cityName}
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              {relevantServices.map((s) => (
                <Link
                  key={s.slug}
                  to={`/${s.slug}/`}
                  className="block bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow border border-gray-100"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{s.navLabel}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.schemaDescription}</p>
                </Link>
              ))}
            </div>
            <Link to="/service-areas/" className="inline-block mt-8 text-blue-600 hover:text-blue-700 font-medium">
              View all service areas →
            </Link>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
              {location.cityName} Fleet Washing FAQs
            </h2>
            <div className="space-y-4 mt-10">
              {location.faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-xl p-6 border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-24 bg-blue-600 text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Get Your Free {location.cityName} Fleet Washing Quote
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Call or submit the form and get a customized quote for your {location.cityName}-area fleet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+16292099274"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call (629) 209-9274
              </a>
              <button
                onClick={scrollToContact}
                className="bg-blue-700 hover:bg-blue-800 border border-blue-500 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
              >
                Use the Quote Form
              </button>
            </div>
            <p className="text-blue-200 mt-6 text-sm">
              Or email <a href="mailto:sales@getfleetcleantn.com" className="underline hover:text-white">sales@getfleetcleantn.com</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-gray-300 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400">© {new Date().getFullYear()} FleetCleanTN. Locally Owned & Operated. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
              <Link to="/service-areas/" className="hover:text-blue-400 transition-colors">Service Areas</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
