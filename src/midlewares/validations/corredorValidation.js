import { BadRequestError, ValidationError } from '../errors/customError.js';
import { CORREDOR_MESSAGES } from '../../constants/messages/corredor.js';

export const validateCorredorBody = (req, res, next) => {
    const { id, latitud, longitud } = req.body;

    if (!id || latitud === undefined || longitud === undefined) {
        throw new BadRequestError(CORREDOR_MESSAGES.REQUIRED_FIELDS);
    }
    if (!/^COR[A-Za-z0-9]{3}$/.test(id)) {
        throw new ValidationError(CORREDOR_MESSAGES.INVALID_ID);
    }
    const lat = parseFloat(latitud);
    if (isNaN(lat) || lat < -90 || lat > 90) {
        throw new ValidationError(CORREDOR_MESSAGES.INVALID_LATITUDE);
    }
    const lng = parseFloat(longitud);
    if (isNaN(lng) || lng < -180 || lng > 180) {
        throw new ValidationError(CORREDOR_MESSAGES.INVALID_LONGITUDE);
    }

   
    req.body.latitud = lat;
    req.body.longitud = lng;

    next();
};
