import express from "express";
import connection from './connection/connection.js';
import logger          from "./midlewares/logger.js";

const app = express();
app.use(logger);
await connection.sync({ alter: false});

export default app;