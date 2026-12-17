export default function Contadores({ libros }) {
  const disponibles = libros.filter((l) => l.disponible).length;
  return (
    <p className="contadores">
      <span>Total: <b>{libros.length}</b></span>
      <span>Disponibles: <b>{disponibles}</b></span>
      <span>Prestados: <b>{libros.length - disponibles}</b></span>
    </p>
  );
}
