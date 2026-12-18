import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../api';
import Mensaje from '../components/Mensaje';

export default function Detalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [libro, setLibro] = useState(null);
  const [nombre, setNombre] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api('/' + id).then(setLibro).catch((e) => setError(e.message));
  }, [id]);

  async function accion(tipo, body) {
    try {
      setLibro(await api(`/${id}/${tipo}`, 'PUT', body));
      setNombre('');
      setError('');
    } catch (e) { setError(e.message); }
  }
  async function eliminar() {
    if (!window.confirm(`¿Eliminar "${libro.titulo}"?`)) return;
    try { await api('/' + id, 'DELETE'); navigate('/'); }
    catch (e) { setError(e.message); }
  }

  if (!libro) return <Mensaje cargando error={error} />;
  return (
    <article>
      <h1>{libro.titulo}</h1>
      {libro.portada && <img src={libro.portada} alt={libro.titulo} style={{ maxWidth: 220, borderRadius: 12 }} />}
      <p>{libro.autor}, {libro.anio}. {libro.categoria}</p>
      <p>{libro.descripcion}</p>
      <Mensaje error={error} />
      {libro.disponible ? (
        <form onSubmit={(e) => { e.preventDefault(); accion('prestar', { nombre }); }}>
          <label>Nombre del lector<input value={nombre} onChange={(e) => setNombre(e.target.value)} required /></label>
          <button>Prestar</button>
        </form>
      ) : (
        <>
          <p>Prestado a <b>{libro.prestadoA}</b> el {new Date(libro.fechaPrestamo).toLocaleDateString()}</p>
          <button onClick={() => accion('devolver')}>Devolver</button>
        </>
      )}
      <p className="acciones">
        <Link to={`/libros/${id}/editar`}>Editar</Link>
        <button className="peligro" onClick={eliminar}>Eliminar</button>
      </p>
    </article>
  );
}
