import { Link } from 'react-router-dom';
export default function BookCard({ libro }) {
  return (
    <Link to={`/libros/${libro.id}`} className={`libro ${libro.disponible ? 'libre' : 'prestado'}`}>
      <h2>{libro.titulo}</h2>
      <p>{libro.autor}</p>
      <strong>{libro.disponible ? 'Disponible' : 'Prestado'}</strong>
    </Link>
  );
}
