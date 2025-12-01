import { distanciaGPS } from '../utils/gpsUtils.js';

const DISTANCIA_ALERTA = 50; 

export const createCorredorService = (Corredor) => {
    const verificarProximidad = async (id, latitud, longitud) => {
        const corredores = await Corredor.findAll({
            where: {
                id: {
                    [Corredor.sequelize.Sequelize.Op.ne]: id
                }
            }
        });

        const corredoresCercanos = corredores.filter(corredor => {
            const distancia = distanciaGPS(
                latitud,
                longitud,
                parseFloat(corredor.latitud),
                parseFloat(corredor.longitud)
            );
            return distancia < DISTANCIA_ALERTA;
        });

        return corredoresCercanos.map(c => c.id);
    };


    const createCorredor = async (id, latitud, longitud) => {
        const [corredor, created] = await Corredor.upsert({
            id,
            latitud,
            longitud
        });
        const alertas = await verificarProximidad(id, latitud, longitud);
        return { corredor, created, alertas };
    };


    const getAllCorredores = async () => {
        const corredores = await Corredor.findAll();
        return corredores;
    };
    return {
        createCorredor,
        getAllCorredores
    };
};
