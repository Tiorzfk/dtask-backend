import { loginUser } from '../services/userService.js';
import { successResponse } from '../utils/response.js';

export const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const result = await loginUser(username, password);
    return successResponse(res, result, 'Login successful');
  } catch (error) {
    next(error);
  }
};
