import express from "express";
import routes from "./routes/index.js";
import requestLogger from "./middlewares/logger.middleware.js";
import notFound from "./middlewares/notFound.middleware.js";

const app = express();

//1. Middlewares globales: se ejcutan en TODAS las peticiones
app.use(express.json());
app.use(requestLogger);

// 2. Rutas
app.use("/api", routes);

// 3. Si nadie respondia antes ->404 (Siemrpe al fianl)
app.use(notFound);

export default app;
