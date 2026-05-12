const express = require('express');
const { body, param } = require('express-validator');
const {
  createTag,
  getTags,
  getTagById,
  updateTag,
  deleteTag
} = require('../controllers/tagController');
const { protect } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validationMiddleware');

const router = express.Router();

router.get('/', protect, getTags);
router.get('/:id', protect, [param('id').isMongoId().withMessage('Invalid tag id')], validate, getTagById);

router.post(
  '/',
  protect,
  [
    body('name').trim().isLength({ min: 2 }).withMessage('Tag name must be at least 2 characters'),
    body('color').optional().matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/).withMessage('Color must be valid HEX')
  ],
  validate,
  createTag
);

router.put(
  '/:id',
  protect,
  [
    param('id').isMongoId().withMessage('Invalid tag id'),
    body('name').optional().trim().isLength({ min: 2 }).withMessage('Tag name must be at least 2 characters'),
    body('color').optional().matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/).withMessage('Color must be valid HEX')
  ],
  validate,
  updateTag
);

router.delete('/:id', protect, [param('id').isMongoId().withMessage('Invalid tag id')], validate, deleteTag);

module.exports = router;
