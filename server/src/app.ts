import express from "express";
import type { Request, Response } from "express";
// import sequelize from "./config/database.js";

const app = express();
app.use(express.json()); //Middleware to parse json requests
//First get request
app.get("/", (req: Request, res: Response) => {
  res.send("Hello World");
});

export default app;