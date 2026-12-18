const router = require('express').Router();
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '../data/libros.json');

const leer = () => JSON.parse(fs.readFileSync(FILE, 'utf8'));
const guardar = (libros) => fs.writeFileSync(FILE, JSON.stringify(libros, null, 2));

// Toma solo los campos editables y los valida
function validar(body = {}) {
  const texto = (v) => (typeof v === 'string' ? v.trim() : '');
  const datos = {
    titulo: texto(body.titulo), autor: texto(body.autor),
    categoria: texto(body.categoria), descripcion: texto(body.descripcion),
    anio: Number(body.anio),
    portada: texto(body.portada),
  };
  if (!datos.titulo || !datos.autor) return { error: 'Título y autor son obligatorios' };
  if (!Number.isInteger(datos.anio) || datos.anio < 1 || datos.anio > new Date().getFullYear())
    return { error: 'El año no es válido' };
  return { datos };
}
const libre = { disponible: true, prestadoA: '', fechaPrestamo: '' };

// Busca el libro una sola vez para todas las rutas con :id
router.param('id', (req, res, next, id) => {
  req.libros = leer();
  req.libro = req.libros.find((l) => l.id === Number(id));
  if (!req.libro) return res.status(404).json({ error: 'Libro no encontrado' });
  next();
});

router.get('/', (req, res) => {
  const { buscar = '', categoria, disponible } = req.query;
  const q = String(buscar).toLowerCase();
  res.json(leer().filter((l) =>
    (l.titulo.toLowerCase().includes(q) || l.autor.toLowerCase().includes(q)) &&
    (!categoria || l.categoria === categoria) &&
    (!disponible || String(l.disponible) === disponible)));
});

router.get('/:id', (req, res) => res.json(req.libro));

router.post('/', (req, res) => {
  const { datos, error } = validar(req.body);
  if (error) return res.status(400).json({ error });
  const libros = leer();
  const id = Math.max(0, ...libros.map((l) => l.id)) + 1;
  const nuevo = { id, ...datos, ...libre };
  guardar([...libros, nuevo]);
  res.status(201).json(nuevo);
});

router.put('/:id', (req, res) => {
  const { datos, error } = validar(req.body);
  if (error) return res.status(400).json({ error });
  Object.assign(req.libro, datos);
  guardar(req.libros);
  res.json(req.libro);
});

router.delete('/:id', (req, res) => {
  guardar(req.libros.filter((l) => l !== req.libro));
  res.json({ mensaje: 'Libro eliminado' });
});

router.put('/:id/prestar', (req, res) => {
  const nombre = String(req.body?.nombre || '').trim();
  if (!nombre) return res.status(400).json({ error: 'Falta el nombre del lector' });
  if (!req.libro.disponible) return res.status(409).json({ error: 'El libro ya está prestado' });
  Object.assign(req.libro, { disponible: false, prestadoA: nombre, fechaPrestamo: new Date().toISOString() });
  guardar(req.libros);
  res.json(req.libro);
});

router.put('/:id/devolver', (req, res) => {
  if (req.libro.disponible) return res.status(409).json({ error: 'El libro no está prestado' });
  Object.assign(req.libro, libre);
  guardar(req.libros);
  res.json(req.libro);
});

module.exports = router;
