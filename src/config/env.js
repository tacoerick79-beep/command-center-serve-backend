import dotenv from "dotenv";

dotenv.config({ quiet: true });

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT),
};

if (Number.isInteger(env.port) === false) {
  throw new Error("Port no valido debido a que esta vacio o letras");
} else if (env.port <= 0 && env.port > 65535) {
  throw new Error("Port no valido debido por que esta fuera de rango ");
}

export default Object.freeze(env);
