import { decryptToken } from '../utils/encryptHelper.js';
import AppError from '../utils/AppError.js';

export const verifyMockToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new AppError('Authorization header missing or invalid', 401));
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = decryptToken(token);
    const { token: tokenVal } = decoded;

    if (tokenVal !== process.env.MOCK_TOKEN_LOGIN) {
      return next(new AppError('Token mismatch', 401));
    }

    req.user = decoded;
    next();
  } catch (error) {
    return next(new AppError('Token invalid', 401));
  }
};
