import env from "./config/env.js";
import { connectDB } from "./config/database.js";
import app from "./app.js";

try {
  await connectDB();
  app.listen(env.port, () => {
    console.log(
      `Servidor escuchando en http://localhost:${env.port} (entorno: ${env.nodeEnv})`,
    );
  });
} catch (error) {
  console.log("No se pudo conectar a MySQL:", error.message);
  process.exit(1);
}
