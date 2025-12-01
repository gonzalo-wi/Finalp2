import { BadRequestError } from '../errors/customError.js';

export const requireFields = (...fields) => {
    return (req, res, next) => {
        const missingFields = fields.filter(field => !req.body[field]);
        
        if (missingFields.length > 0) {
            throw new BadRequestError(
                `Campos requeridos faltantes: ${missingFields.join(', ')}`
            );
        }
        
        next();
    };
};
