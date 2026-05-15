const express = require('express');
const { body, param } = require('express-validator');
const {
  getUsers,
  getUserById,
  deleteUser,
  updateMe,
  uploadAvatar,
  getMyTasks
} = require('../controllers/userController');
const { protect, admin } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validationMiddleware');
const upload = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.get('/', protect, admin, getUsers);
router.get('/my-tasks', protect, getMyTasks);
router.get('/:id', protect, [param('id').isMongoId().withMessage('Invalid user id')], validate, getUserById);

router.delete('/:id', protect, admin, [param('id').isMongoId().withMessage('Invalid user id')], validate, deleteUser);

router.put(
  '/me',
  protect,
  [
    body('name').optional().trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
    body('email').optional().isEmail().withMessage('Invalid email').normalizeEmail()
  ],
  validate,
  updateMe
);

router.post('/avatar', protect, upload.single('avatar'), uploadAvatar);

module.exports = router;
