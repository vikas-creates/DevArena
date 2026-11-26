import express from "express";
import type { Request, Response } from "express";
import authRoutes from "../src/routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
const app = express();
app.use(express.json()); //Middleware to parse json requests
app.use("/api/auth", authRoutes); //Auth routes
app.use("/api/user", userRoutes); //User routes

export default app;