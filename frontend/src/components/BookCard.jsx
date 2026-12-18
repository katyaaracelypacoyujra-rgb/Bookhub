import { Link } from 'react-router-dom';
export default function BookCard({ libro }) {
  return (
    <Link to={`/libros/${libro.id}`} className={`libro ${libro.disponible ? 'libre' : 'prestado'}`}>
    <h2 style={libro.portada ? { backgroundImage: `url(${libro.portada})`, backgroundSize: 'cover', backgroundPosition: 'center', color: 'transparent' } : undefined}>{libro.titulo}</h2>      <p>{libro.autor}</p>
      <strong>{libro.disponible ? 'Disponible' : 'Prestado'}</strong>
    </Link>
  );
}
