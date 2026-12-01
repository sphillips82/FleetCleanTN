import { Routes, Route } from 'react-router';
import Home from './components/Home';
import Go from './components/Go';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/go" element={<Go />} />
    </Routes>
  );
}

export default App;
