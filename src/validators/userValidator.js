import Joi from 'joi';
import AppError from '../utils/AppError.js';

export const loginValidation = (req) => {
  const schema = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().required(),
  });

  const { error } = schema.validate(req.body);
  if (error) throw new AppError(error.details[0].message, 400);
};
