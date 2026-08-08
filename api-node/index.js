const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

// Modelo de Mongoose con título y fecha
const TareaSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    fecha: { type: Date, default: Date.now }
});

const Tarea = mongoose.model('Tarea', TareaSchema);

// Endpoint GET /health
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date() });
});

// Endpoint GET /tareas (Lista)
app.get('/tareas', async (req, res) => {
    try {
        const tareas = await Tarea.find();
        res.json(tareas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Endpoint POST /tareas (Crea registro)
app.post('/tareas', async (req, res) => {
    try {
        const nuevaTarea = new Tarea({ titulo: req.body.titulo });
        await nuevaTarea.save();
        res.status(201).json(nuevaTarea);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Conexión a MongoDB
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('Conexión exitosa a MongoDB');
        app.listen(PORT, () => console.log(`API escuchando en el puerto ${PORT}`));
    })
    .catch((err) => {
        console.error('Error al conectar con MongoDB:', err);
        process.exit(1);
    });