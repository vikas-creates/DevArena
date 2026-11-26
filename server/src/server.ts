import app from "./app.js";
import sequelize from "./config/database.js";

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Database connection has been established successfully.');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : "unknown error";
        console.error("Database connection failed:");
        console.error(message);
        console.error("Server will not start due to database connection failure.");
        process.exit(1);
    }
    }

    void startServer();