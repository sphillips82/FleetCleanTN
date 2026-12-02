import { Routes, Route } from 'react-router';
import Home from './components/Home';
import ServicePage from './components/ServicePage';
import Go from './components/Go';
import { services } from './data/services';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {services.map((s) => (
        <Route key={s.slug} path={`/${s.slug}`} element={<ServicePage service={s} />} />
      ))}
      <Route path="/go" element={<Go />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default App;
