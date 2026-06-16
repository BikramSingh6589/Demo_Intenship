import express from 'express';
import {
  register,
  verifyRegisterOtp,
  login,
  verifyLoginOtp,
  profile,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/verify-register-otp', verifyRegisterOtp);
router.post('/login', login);
router.post('/verify-login-otp', verifyLoginOtp);
router.get('/profile', protect, profile);

export default router;
