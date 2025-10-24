import { encryptToken } from '../utils/encryptHelper.js';
import AppError from '../utils/AppError.js';

export const loginUser = async (username, password) => {
  if (!username || !password) {
    throw new AppError('Invalid username or password', 401);
  }

  const payload = {
    username,
    role: 'admin',
    token: process.env.MOCK_TOKEN_LOGIN
  };

  const token = encryptToken(payload);

  return {
    token,
    user: { username, role: 'admin' },
  };
};
