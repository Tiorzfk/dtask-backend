import AppError from '../utils/AppError.js';
import { errorResponse } from '../utils/response.js';

export const errorHandler = (err, req, res, next) => {
  // Default error
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  if (!(err instanceof AppError)) {
    console.error('💥 Unexpected Error:', err);
    statusCode = 500;
    message = 'Something went wrong';
  }

  return errorResponse(res, message, statusCode);
};
