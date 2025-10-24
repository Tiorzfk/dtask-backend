import express from 'express';
import { login } from '../controllers/userController.js';
import { loginValidation } from '../validators/userValidator.js';
import { validate } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.post('/auth/login', validate(loginValidation), login);

export default router;
