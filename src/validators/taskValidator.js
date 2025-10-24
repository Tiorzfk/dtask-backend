import Joi from 'joi';
import AppError from '../utils/AppError.js';

export const createTaskValidation = (req) => {
  const schema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().optional(),
    status: Joi.string().valid('pending', 'in_progress', 'done').optional(),
    userName: Joi.string().optional(),
  });

  const { error } = schema.validate(req.body);
  if (error) throw new AppError(error.details[0].message, 400);
};

export const updateTaskValidation = (req) => {
  const schema = Joi.object({
    title: Joi.string().optional(),
    description: Joi.string().optional(),
    status: Joi.string().valid('pending', 'in_progress', 'done').optional(),
    userName: Joi.string().optional(),
  });

  const { error } = schema.validate(req.body);
  if (error) throw new AppError(error.details[0].message, 400);
};
