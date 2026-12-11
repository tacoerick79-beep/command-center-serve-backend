import { Sequelize } from "sequelize";
import env from "./env.js";

const sequelize = new Sequelize(env.db.name, env.db.user, env.db.password, {
  host: env.db.host,
  port: env.db.port,
  dialect: "mysql",

  logging: env.nodeEnv === "development" ? console.log : false,

  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

export const connectDB = async () => {
  await sequelize.authenticate();
  if (env.nodeEnv === "development") {
    await sequelize.sync();
  }
  console.log(
    `Conectado a MySQL: ${env.db.name} en ${env.db.host}:${env.db.port}`,
  );
};

export default sequelize;
