import sequelize from "../config/database.js";
import umzug from "../config/umzug.js";

// This script is used to rollback migrations using Umzug and Sequelize.
// migration:down -- --step=1  // Rollback the last migration and if step=2 than rollback the last 2 migrations
// migration:down -- --to=20260921123000-create-users.ts  // Rollback to a specific migration
// migration:down  // Rollback all migrations

const args = process.argv.slice(2);

const stepArg = args.find((arg) => arg.startsWith("--step="));
const toArg = args.find((arg) => arg.startsWith("--to="));

try {
  await sequelize.authenticate();

  let result;

  if (stepArg) {
    const step = Number(stepArg.split("=")[1]);

    result = await umzug.down({ step });
  } else if (toArg) {
    const to = String(toArg.split("=")[1]);

    result = await umzug.down({ to, });
  } else {
    result = await umzug.down({ to: 0 });

    const tables = await sequelize.getQueryInterface().showAllTables();
    if (tables.includes("SequelizeMeta")) {
      await sequelize.getQueryInterface().dropTable("SequelizeMeta");
    }
  }

  console.log('Rollback result:', result);

  await sequelize.close();

  console.log('Rollback executed successfully.');
  process.exit(0);
} catch (error) {
  console.error('Error occurred while executing rollback:', error);
  process.exit(1);
}