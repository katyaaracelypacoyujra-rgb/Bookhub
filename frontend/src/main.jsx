import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Catalogo from './pages/Catalogo';
import Detalle from './pages/Detalle';
import Formulario from './pages/Formulario';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Navbar />
    <main>
      <Routes>
        <Route path="/" element={<Catalogo />} />
        <Route path="/libros/nuevo" element={<Formulario />} />
        <Route path="/libros/:id" element={<Detalle />} />
        <Route path="/libros/:id/editar" element={<Formulario />} />
        <Route path="*" element={<p>Página no encontrada.</p>} />
      </Routes>
    </main>
  </BrowserRouter>
);
