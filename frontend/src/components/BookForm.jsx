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
    <label>{label}<input name={name} value={libro[name] ??''} onChange={cambiar} /></label>
  );
  return (
    <form onSubmit={enviar}>
      {campo('titulo', 'Título')}
      {campo('autor', 'Autor')}
      {campo('categoria', 'Categoría')}
      {campo('anio', 'Año')}
      {campo('portada','https://www.google.com/imgres?q=portada%20de%20100%20a%C3%B1os%20de%20soledad&imgurl=https%3A%2F%2Fwww.rae.es%2Fsites%2Fdefault%2Ffiles%2Fportada_cien_anos_de_soledad_0.jpg&imgrefurl=https%3A%2F%2Fwww.rae.es%2Fobras-academicas%2Fediciones-conmemorativas%2Fcien-anos-de-soledad&docid=lpiLxp0Q2ZFY3M&tbnid=QECmPxJV2bEsmM&vet=12ahUKEwi76v2WjdyYAxWNrZUCHQyzLgUQnPAOegQILxAA..i&w=1360&h=2405&hcb=2&ved=2ahUKEwi76v2WjdyYAxWNrZUCHQyzLgUQnPAOegQILxAA')}
      <label>Descripción<textarea name="descripcion" value={libro.descripcion} onChange={cambiar} /></label>
      <Mensaje error={error} />
      <button>Guardar libro</button>
    </form>
  );
}
