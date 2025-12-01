import { Router } from "express";
import corredorRoutes from './corredorRoutes.js';

const router = Router();
router.use('/corredores', corredorRoutes);

export default router;