const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// Ruta principal (puede mostrar info del proyecto)
app.get("/", (req, res) => {
  res.send(`
    <h1>Request Header Parser Microservice</h1>
    <p>Prueba la API con:</p>
    <a href="/api/whoami">/api/whoami</a>
  `);
});

// Ruta API principal
app.get("/api/whoami", (req, res) => {
  res.json({
    ipaddress: req.ip,
    language: req.headers["accept-language"],
    software: req.headers["user-agent"]
  });
});

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
