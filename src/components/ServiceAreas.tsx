import { Link } from 'react-router';
import { MapPin, Phone, ChevronRight } from 'lucide-react';
import { locations } from '../data/locations';

export default function ServiceAreas() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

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
              <li aria-current="page" className="text-blue-400">Service Areas</li>
            </ol>
          </nav>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Fleet Washing Service Areas in Middle Tennessee
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl leading-relaxed">
            On-site mobile fleet washing across Nashville and Middle Tennessee. We come to your yard, depot, or job site.
          </p>
        </div>
      </header>

      <main>
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Fleet Clean TN is a locally owned, owner-operated mobile fleet washing service based in the Nashville area. We do not operate a public wash facility — instead, our crew brings all washing equipment directly to your location on the schedule that works for your operation.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Our established service range covers Nashville and surrounding Middle Tennessee communities, including the cities below. If your fleet is based nearby and isn't listed, call us — we will tell you honestly whether we can serve your location.
            </p>
          </div>
        </section>

        <section className="pb-20 bg-white">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="grid md:grid-cols-3 gap-8">
              {locations.map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/${loc.slug}/`}
                  className="block bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow border border-gray-100"
                >
                  <MapPin className="w-8 h-8 text-blue-600 mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{loc.cityName}, TN</h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{loc.schemaDescription}</p>
                  <span className="text-blue-600 font-medium text-sm">Fleet washing in {loc.cityName} →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-24 bg-blue-600 text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Request Your Free Fleet Quote</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Serving Nashville and Middle Tennessee. Call or submit the form for a customized fleet washing quote.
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
            <Link to="/" className="hover:text-blue-400 transition-colors text-sm">Back to Home</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
