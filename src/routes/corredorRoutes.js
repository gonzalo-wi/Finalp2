import express from 'express';
import { createCorredorController } from '../controller/corredorController.js';
import { createCorredorService } from '../service/corredorService.js';
import { validateCorredorBody } from '../midlewares/validations/corredorValidation.js';
import corredorRepository from '../repository/corredorRepository.js';

const router = express.Router();


const corredorService = createCorredorService(corredorRepository);
const { upsertCorredor, getCorredores } = createCorredorController(corredorService);

router.post('/', validateCorredorBody, upsertCorredor);
router.get('/', getCorredores);

export default router;
