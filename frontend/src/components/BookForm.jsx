import { useState } from 'react';
import Mensaje from './Mensaje';
export default function BookForm({ inicial, onGuardar }) {
  const [libro, setLibro] = useState(inicial);
  const [error, setError] = useState('');
  const cambiar = (e) => setLibro({ ...libro, [e.target.name]: e.target.value });

  async function enviar(e) {
    e.preventDefault();
    const anio = Number(libro.anio);
    if (!libro.titulo.trim() || !libro.autor.trim()) return setError('Título y autor son obligatorios');
    if (!Number.isInteger(anio) || anio < 1 || anio > new Date().getFullYear()) return setError('El año no es válido');
    try { await onGuardar(libro); } catch (err) { setError(err.message); }
  }

  const campo = (name, label) => (
    <label>{label}<input name={name} value={libro[name]} onChange={cambiar} /></label>
  );
  return (
    <form onSubmit={enviar}>
      {campo('titulo', 'Título')}
      {campo('autor', 'Autor')}
      {campo('categoria', 'Categoría')}
      {campo('anio', 'Año')}
      <label>Descripción<textarea name="descripcion" value={libro.descripcion} onChange={cambiar} /></label>
      <Mensaje error={error} />
      <button>Guardar libro</button>
    </form>
  );
}
