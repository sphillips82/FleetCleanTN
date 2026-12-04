import { Link } from 'react-router';
import { Phone, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center px-6 text-center">
      <p className="text-blue-400 font-bold text-2xl mb-4">404</p>
      <h1 className="text-4xl md:text-5xl font-bold mb-6">Page Not Found</h1>
      <p className="text-xl text-gray-300 max-w-xl mb-10">
        The page you're looking for doesn't exist. Explore our fleet washing services or call us for a free quote.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          to="/"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors inline-flex items-center justify-center gap-2"
        >
          <Home className="w-5 h-5" />
          Back to Home
        </Link>
        <a
          href="tel:+16292099274"
          className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors inline-flex items-center justify-center gap-2"
        >
          <Phone className="w-5 h-5" />
          (629) 209-9274
        </a>
      </div>
    </div>
  );
}
