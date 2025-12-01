import { ERROR_MESSAGES } from '../../constants/messages/errors.js';

export class CustomError extends Error {
    constructor(message, statusCode = 500) {
        super(message);
        this.statusCode = statusCode;
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor);
    }
}


export class NotFoundError extends CustomError {
    constructor(message = ERROR_MESSAGES.NOT_FOUND) {
        super(message, 404);
    }
}

export class BadRequestError extends CustomError {
    constructor(message = ERROR_MESSAGES.BAD_REQUEST) {
        super(message, 400);
    }
}

export class UnauthorizedError extends CustomError {
    constructor(message = ERROR_MESSAGES.UNAUTHORIZED) {
        super(message, 401);
    }
}

export class ForbiddenError extends CustomError {
    constructor(message = ERROR_MESSAGES.FORBIDDEN) {
        super(message, 403);
    }
}

export class ValidationError extends CustomError {
    constructor(message = ERROR_MESSAGES.VALIDATION_ERROR) {
        super(message, 422);
    }
}
