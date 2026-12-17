import { useState, useEffect } from 'react';
import { api } from '../api';
import SearchBar from '../components/SearchBar';
import BookList from '../components/BookList';
import Contadores from '../components/Contadores';
import Mensaje from '../components/Mensaje';

export default function Catalogo() {
  const [filtros, setFiltros] = useState({ buscar: '', categoria: '', disponible: '' });
  const [todos, setTodos] = useState([]);
  const [libros, setLibros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // Todos los libros: para contadores y categorías
  useEffect(() => {
    api().then(setTodos).catch(() => setError('No se pudo conectar con la API'));
  }, []);

  // Libros filtrados por el servidor
  useEffect(() => {
    let vigente = true; // ignora respuestas de búsquedas anteriores
    api('?' + new URLSearchParams(filtros))
      .then((data) => vigente && setLibros(data))
      .catch(() => vigente && setError('No se pudo conectar con la API'))
      .finally(() => vigente && setCargando(false));
    return () => { vigente = false; };
  }, [filtros]);

  const categorias = [...new Set(todos.map((l) => l.categoria).filter(Boolean))];
  return (
    <>
      <h1>Catálogo</h1>
      <Contadores libros={todos} />
      <SearchBar filtros={filtros} setFiltros={setFiltros} categorias={categorias} />
      <Mensaje cargando={cargando} error={error} />
      {!cargando && !error && <BookList libros={libros} />}
    </>
  );
}
