const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const perfil = {
    nombre: "Jorge Ivan Samayoa Sian",
    albumFavorito: "La Vida era más Corta"
};

app.get('/', (req, res) => {
    res.json({
        version: 'v1.0.1',
        nombre: perfil.nombre,
        album_favorito: perfil.albumFavorito
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});