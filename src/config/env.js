import dotenv from "dotenv";

dotenv.config({ quiet: true });

const env = {
  nodeEnv: process.env.NODE_ENV,
  port: Number(process.env.PORT),
  db: Object.freeze({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  }),
};

if (Number.isInteger(env.port) === false) {
  throw new Error("Port no valido debido a que esta vacio o letras");
} else if (env.port <= 0 || env.port > 65535) {
  throw new Error("Port no valido debido por que esta fuera de rango ");
}

const required = {
  DB_NAME: env.db.name,
  DB_USER: env.db.user,
  DB_PASSWORD: env.db.password,
  DB_HOST: env.db.host,
  DB_PORT: env.db.port,
};
const missing = Object.keys(required).filter((key) => !required[key]);

if (missing.length != 0) {
  throw new Error(`Faltan variables en .env:${missing}`);
}

export default Object.freeze(env);
