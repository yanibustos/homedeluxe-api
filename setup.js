const { Sequelize, Model, DataTypes } = require("sequelize");

const connectionString = process.env.DB_CONNECTION_STRING?.trim();
const useSsl = process.env.DB_SSL === "true";

const commonOptions = {
  logging: false,
  ...(useSsl && {
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  }),
};

const sequelize = connectionString
  ? new Sequelize(connectionString, commonOptions)
  : new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
      ...commonOptions,
      host: process.env.DB_HOST,
      dialect: process.env.DB_CONNECTION,
      port: process.env.DB_PORT,
    });

module.exports = { sequelize, Model, DataTypes };
