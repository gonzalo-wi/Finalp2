import { asyncHandler } from '../midlewares/index.js';
import { CORREDOR_MESSAGES } from '../constants/messages/corredor.js';

export const createCorredorController = (corredorService) => {
    const upsertCorredor = asyncHandler(async (req, res) => {
        const { id, latitud, longitud } = req.body;

        const { corredor, created, alertas } = await corredorService.createCorredor(id, latitud, longitud);

        res.status(created ? 201 : 200).json({
            success: true,
            message: created ? CORREDOR_MESSAGES.CREATED : CORREDOR_MESSAGES.UPDATED,
            data: corredor,
            alertas
        });
    });

    const getCorredores = asyncHandler(async (req, res) => {
        const corredores = await corredorService.getAllCorredores();

        res.status(200).json({
            success: true,
            message: CORREDOR_MESSAGES.LIST_SUCCESS,
            count: corredores.length,
            data: corredores
        });
    });

    return {
        upsertCorredor,
        getCorredores
    };
};
