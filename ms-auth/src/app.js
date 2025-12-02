// ms-auth/src/app.js

const express = require('express');
const config = require('./config');
const authRouter = require('./api/routes/auth.routes'); // Importa el enrutador
const errorHandler = require('./api/middlewares/errorHandler');

const app = express();

const client = require('prom-client'); // <--- 1. IMPORTAR

// --- 2. CONFIGURAR MÉTRICAS ---
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();

app.get('/metrics', async (req, res) => {
  try {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
  } catch (ex) {
    res.status(500).end(ex);
  }
});
// ------------------------------

app.use(express.json());

// Aquí se usa la variable 'authRouter'. Si el archivo importado no exporta
// una función, aquí es donde Express falla.
app.use('/auth', authRouter);

app.use(errorHandler);

app.listen(config.port, () => {
    console.log(`MS_Auth escuchando en el puerto ${config.port}`);
});