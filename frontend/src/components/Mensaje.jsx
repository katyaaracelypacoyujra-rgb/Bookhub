export default function Mensaje({ cargando, error }) {
  if (error) return <p className="error" role="alert">{error}</p>;
  return cargando ? <p>Cargando…</p> : null;
}
