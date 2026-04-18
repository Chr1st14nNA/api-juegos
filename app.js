const express = require('express');
const app = express();

app.use(express.json());

// Arreglo en memoria
let juegos = [
  { id: 1, titulo: "Zelda", plataforma: "Nintendo Switch" },
  { id: 2, titulo: "Halo", plataforma: "Xbox" }
];

// GET /juegos
app.get('/juegos', (req, res) => {
  res.json(juegos);
});

// POST /juegos
app.post('/juegos', (req, res) => {
  const nuevoJuego = req.body;

  if (!nuevoJuego.id || !nuevoJuego.titulo || !nuevoJuego.plataforma) {
    return res.status(400).json({ mensaje: "Datos incompletos" });
  }

  juegos.push(nuevoJuego);
  res.status(201).json(nuevoJuego);
});

// GET /juegos/:id
app.get('/juegos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const juego = juegos.find(j => j.id === id);

  if (!juego) {
    return res.status(404).json({ mensaje: "Juego no encontrado" });
  }

  res.json(juego);
});

// DELETE /juegos/:id
app.delete('/juegos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = juegos.findIndex(j => j.id === id);

  if (index === -1) {
    return res.status(404).json({ mensaje: "Juego no encontrado" });
  }

  juegos.splice(index, 1);
  res.json({ mensaje: "Juego eliminado" });
});

// Servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});