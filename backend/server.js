const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/libros', require('./routes/libros'));
const path = require('path');
const dist = path.join(__dirname, '../frontend/dist');
app.use(express.static(dist));
app.get(/^(?!\/api).*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));
app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));
app.use((err, req, res, next) => {
  const status = err.status || 500; // un JSON mal escrito llega como 400
  res.status(status).json({ error: status === 400 ? 'JSON inválido' : 'Error del servidor' });
});

app.listen(process.env.PORT || 4000, () => console.log('API en http://localhost:4000'));
