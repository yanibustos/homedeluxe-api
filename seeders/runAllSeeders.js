require("dotenv").config();
const { sequelize } = require("../setup");

// Load every model and association before rebuilding the schema.
require("../models");
require("../models/Admin");

async function runAllSeeders() {
  await sequelize.sync({ force: true });

  await require("./userSeeder")();
  await require("./adminSeeder")();
  await require("./categorySeeder")();
  await require("./productSeeder")();
  await require("./orderSeeder")();

  console.log("Se corrieron los seeders");
}

if (require.main === module) {
  runAllSeeders()
    .catch((error) => {
      console.error("Error running seeders:", error);
      process.exitCode = 1;
    })
    .finally(() => sequelize.close());
} else {
  module.exports = runAllSeeders;
}

// para correr los seeders crear primero una base de datos en tableplus, actualizar .env
// y correr en la terminal "node seeders/runAllSeeders.js"
