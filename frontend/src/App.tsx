import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './paginas/Home';
import Colonias from './paginas/Colonias';
import Acogida from './paginas/Acogida';
import Voluntario from './paginas/Voluntario';
import Adopta from './paginas/Adopta';
import Colabora from './paginas/Colabora';
import Mantequilla from './paginas/finalesfelices/Mantequilla';
import Galleta from './paginas/finalesfelices/Galleta';
import Sombra from './paginas/finalesfelices/Sombra';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/colonias" element={<Colonias />} />
        <Route path="/acogida" element={<Acogida />} />
        <Route path="/voluntario" element={<Voluntario />} />
        <Route path="/colabora" element={<Colabora />} />
        <Route path="/finalesfelices/mantequilla" element={<Mantequilla />} />
        <Route path="/finalesfelices/galleta" element={<Galleta />} />
        <Route path="/finalesfelices/sombra" element={<Sombra />} />
        <Route path="/Adopta" element={<Adopta />} />
      </Routes>
    </Router>
  );
}

export default App;
