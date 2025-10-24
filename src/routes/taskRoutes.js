import express from 'express';
import * as taskController from '../controllers/taskController.js';
import { createTaskValidation, updateTaskValidation } from '../validators/taskValidator.js';
import { validate } from '../middleware/validateMiddleware.js';
import { verifyMockToken } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(verifyMockToken);

router.get('/', taskController.getTasks);
router.post('/', validate(createTaskValidation), taskController.createTask);
router.put('/:id', validate(updateTaskValidation), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

export default router;
