import BookCard from './BookCard';
export default function BookList({ libros }) {
  if (!libros.length) return <p>No hay libros con esos filtros.</p>;
  return <div className="lista">{libros.map((l) => <BookCard key={l.id} libro={l} />)}</div>;
}
