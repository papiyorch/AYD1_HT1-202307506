const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const perfil = {
    nombre: "Jorge Ivan Samayoa Sian",
    cancionFavorita: "Carencias de Cordura"
};

app.get('/', (req, res) => {
    res.json({
        version: 'v1.0.0',
        nombre: perfil.nombre,
        cancion_favorita: perfil.cancionFavorita
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});