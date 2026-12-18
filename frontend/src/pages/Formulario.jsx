import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api';
import BookForm from '../components/BookForm';
import Mensaje from '../components/Mensaje';

const vacio = { titulo: '', autor: '', categoria: '', anio: '', descripcion: '', portada: '' };

export default function Formulario() {
  const { id } = useParams(); // si hay id, estamos editando
  const navigate = useNavigate();
  const [inicial, setInicial] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setInicial(null);
    setError('');
    if (!id) return setInicial(vacio);
    api('/' + id).then(setInicial).catch((e) => setError(e.message));
  }, [id]);

  async function guardar(libro) {
    const r = await api(id ? '/' + id : '', id ? 'PUT' : 'POST', libro);
    navigate('/libros/' + r.id);
  }

  return (
    <>
      <h1>{id ? 'Editar libro' : 'Nuevo libro'}</h1>
      {inicial ? <BookForm key={id || 'nuevo'} inicial={inicial} onGuardar={guardar} /> : <Mensaje cargando error={error} />}
    </>
  );
}
