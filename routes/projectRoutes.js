const express = require('express');
const { body, param } = require('express-validator');
const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
} = require('../controllers/projectController');
const { protect } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validationMiddleware');

const router = express.Router();

router.get('/', protect, getProjects);
router.get('/:id', protect, [param('id').isMongoId().withMessage('Invalid project id')], validate, getProjectById);

router.post(
  '/',
  protect,
  [body('title').trim().isLength({ min: 2 }).withMessage('Title must be at least 2 characters')],
  validate,
  createProject
);

router.put(
  '/:id',
  protect,
  [
    param('id').isMongoId().withMessage('Invalid project id'),
    body('title').optional().trim().isLength({ min: 2 }).withMessage('Title must be at least 2 characters')
  ],
  validate,
  updateProject
);

router.delete('/:id', protect, [param('id').isMongoId().withMessage('Invalid project id')], validate, deleteProject);

module.exports = router;
