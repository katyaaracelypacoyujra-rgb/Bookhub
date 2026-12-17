export default function SearchBar({ filtros, setFiltros, categorias }) {
  const cambiar = (e) => setFiltros({ ...filtros, [e.target.name]: e.target.value });
  return (
    <div className="filtros">
      <input name="buscar" aria-label="Buscar" placeholder="Buscar por título o autor" value={filtros.buscar} onChange={cambiar} />
      <select name="categoria" aria-label="Categoría" value={filtros.categoria} onChange={cambiar}>
        <option value="">Todas las categorías</option>
        {categorias.map((c) => <option key={c}>{c}</option>)}
      </select>
      <select name="disponible" aria-label="Disponibilidad" value={filtros.disponible} onChange={cambiar}>
        <option value="">Todos</option>
        <option value="true">Disponibles</option>
        <option value="false">Prestados</option>
      </select>
    </div>
  );
}
