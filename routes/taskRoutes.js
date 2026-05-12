const express = require('express');
const { body, param, query } = require('express-validator');
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const { protect } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validationMiddleware');

const router = express.Router();

const statusEnum = ['Todo', 'In Progress', 'Done'];
const priorityEnum = ['Low', 'Medium', 'High'];

router.get(
  '/',
  protect,
  [
    query('projectId').optional().isMongoId().withMessage('Invalid projectId'),
    query('my').optional().isIn(['true', 'false']).withMessage('my must be true or false')
  ],
  validate,
  getTasks
);

router.get('/:id', protect, [param('id').isMongoId().withMessage('Invalid task id')], validate, getTaskById);

router.post(
  '/',
  protect,
  [
    body('title').trim().isLength({ min: 2 }).withMessage('Title must be at least 2 characters'),
    body('projectId').isMongoId().withMessage('Valid projectId is required'),
    body('status').optional().isIn(statusEnum).withMessage(`Status must be one of: ${statusEnum.join(', ')}`),
    body('priority').optional().isIn(priorityEnum).withMessage(`Priority must be one of: ${priorityEnum.join(', ')}`),
    body('assignee').optional({ nullable: true }).isMongoId().withMessage('assignee must be a valid user id'),
    body('tags').optional().isArray().withMessage('tags must be an array')
  ],
  validate,
  createTask
);

router.put(
  '/:id',
  protect,
  [
    param('id').isMongoId().withMessage('Invalid task id'),
    body('title').optional().trim().isLength({ min: 2 }).withMessage('Title must be at least 2 characters'),
    body('projectId').optional().isMongoId().withMessage('projectId must be valid'),
    body('status').optional().isIn(statusEnum).withMessage(`Status must be one of: ${statusEnum.join(', ')}`),
    body('priority').optional().isIn(priorityEnum).withMessage(`Priority must be one of: ${priorityEnum.join(', ')}`),
    body('assignee').optional({ nullable: true }).isMongoId().withMessage('assignee must be valid user id'),
    body('tags').optional().isArray().withMessage('tags must be an array')
  ],
  validate,
  updateTask
);

router.delete('/:id', protect, [param('id').isMongoId().withMessage('Invalid task id')], validate, deleteTask);

module.exports = router;
