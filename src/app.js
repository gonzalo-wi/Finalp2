import express from "express";
import logger from "./midlewares/logger.js";
import { errorHandler, notFound } from './midlewares/index.js';
import router from './routes/index.js';


const app = express();
app.use(express.json());
app.use(logger);
app.use("/api", router);
app.use(notFound);
app.use(errorHandler);

export default app;