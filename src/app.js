const express = require("express");
const routes = require("./routes");
const logger = require("./middlewares/logger.middleware");
const notFound = require("./middlewares/notFound.middleware");

const app = express();
//1. Middlewares globales: se ejcutan en TODAS las peticiones
app.use(express.json());
app.use(logger.url);

// 2. Rutas
app.use("/api", routes);

// 3. Si nadie respondia antes ->404 (Siemrpe al fianl)
app.use(notFound.notFound);

module.exports = app;
