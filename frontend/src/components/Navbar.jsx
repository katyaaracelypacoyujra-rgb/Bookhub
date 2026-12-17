import { Link } from 'react-router-dom';
export default function Navbar() {
  return (
    <nav>
      <Link to="/" className="marca">BookHub</Link>
      <Link to="/libros/nuevo">Nuevo libro</Link>
    </nav>
  );
}
