import umzug from '../config/umzug.js';
import sequelize from '../config/database.js';

// # run only one
// npm run migration:up -- 20260921123000-create-users.ts

// # run all
// npm run migration:up
const args = process.argv.slice(2);
const migrationFile = args[0];

try {
    await sequelize.authenticate();

    let result;

    
        const pending = await umzug.pending();
        const executed = await umzug.executed();

        console.log("Pending:", pending.map((m) => m.name));
        console.log("Executed:", executed.map((m) => m.name));
        console.log("Requested:", migrationFile);

    if (args.length === 0) {
        //No arguments at all, run all migrations
        result = await umzug.up();
    } else if (args.length === 1 && migrationFile !== undefined && migrationFile.endsWith('.ts')) {
        result = await umzug.up({
            migrations: [migrationFile],
        });
    } else {
        // Anything else → invalid usage, run nothing
        console.error("Invalid migration command.");
        console.error("Use:");
        console.error("npm run migration:up");
        console.error(
            "npm run migration:up -- <migration-file.ts>"
        );
    }
    process.exit(0);
} catch (error) {
    console.error('Error occurred while executing migrations:', error);
    await sequelize.close();
    process.exit(1);
}
