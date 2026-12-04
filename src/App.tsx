import { Routes, Route } from 'react-router';
import Home from './components/Home';
import ServicePage from './components/ServicePage';
import LocationPage from './components/LocationPage';
import ServiceAreas from './components/ServiceAreas';
import Go from './components/Go';
import NotFound from './components/NotFound';
import { services } from './data/services';
import { locations } from './data/locations';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {services.map((s) => (
        <Route key={s.slug} path={`/${s.slug}`} element={<ServicePage service={s} />} />
      ))}
      <Route path="/service-areas" element={<ServiceAreas />} />
      {locations.map((l) => (
        <Route key={l.slug} path={`/${l.slug}`} element={<LocationPage location={l} />} />
      ))}
      <Route path="/go" element={<Go />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
