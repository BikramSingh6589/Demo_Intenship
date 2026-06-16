import asyncHandler from 'express-async-handler';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { generateOtp } from '../utils/generateOtp.js';
import sendEmail from '../utils/sendEmail.js';
import generateToken from '../utils/generateToken.js';
import { isConfigured } from '../config/smtp.js';

const OTP_EXPIRES_MIN = Number(process.env.OTP_EXPIRES_IN_MINUTES) || 10;

// POST /api/auth/register
export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Name, email and password are required');
  }

  const exists = await User.findOne({ email });
  if (exists) {
    res.status(400);
    throw new Error('User already exists with that email');
  }

  if (!isConfigured) {
    res.status(503);
    throw new Error('Email service is not configured. OTP cannot be sent.');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const otpPlain = generateOtp(6);
  const hashedOtp = await bcrypt.hash(otpPlain, 10);

  const otpExpiresAt = new Date(Date.now() + OTP_EXPIRES_MIN * 60 * 1000);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    otp: hashedOtp,
    otpExpiresAt,
    isEmailVerified: false,
  });

  try {
    await sendEmail({
      to: email,
      subject: 'Your registration OTP',
      text: `Your verification code is: ${otpPlain}`,
      html: `<p>Your verification code is: <strong>${otpPlain}</strong></p>`,
    });
  } catch (emailError) {
    await User.deleteOne({ _id: user._id });
    res.status(503);
    throw new Error('Email service is not configured. OTP cannot be sent.');
  }

  res.status(201).json({ message: 'OTP sent to email' });
});

// POST /api/auth/verify-register-otp
export const verifyRegisterOtp = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    res.status(400);
    throw new Error('Email and OTP are required');
  }

  const user = await User.findOne({ email });
  if (!user || !user.otp) {
    res.status(400);
    throw new Error('Invalid request');
  }

  if (user.otpExpiresAt && user.otpExpiresAt < Date.now()) {
    res.status(400);
    throw new Error('OTP has expired');
  }

  const match = await bcrypt.compare(otp, user.otp);
  if (!match) {
    res.status(400);
    throw new Error('Invalid OTP');
  }

  user.isEmailVerified = true;
  user.otp = undefined;
  user.otpExpiresAt = undefined;
  await user.save();

  const token = generateToken(user._id);

  res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      isEmailVerified: user.isEmailVerified,
    },
  });
});

// POST /api/auth/login
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error('Email and password are required');
  }

  const user = await User.findOne({ email });
  if (!user) {
    res.status(400);
    throw new Error('Invalid credentials');
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    res.status(400);
    throw new Error('Invalid credentials');
  }

  if (!isConfigured) {
    res.status(503);
    throw new Error('Email service is not configured. OTP cannot be sent.');
  }

  // Generate login OTP and send
  const otpPlain = generateOtp(6);
  const hashedOtp = await bcrypt.hash(otpPlain, 10);
  const otpExpiresAt = new Date(Date.now() + OTP_EXPIRES_MIN * 60 * 1000);

  user.otp = hashedOtp;
  user.otpExpiresAt = otpExpiresAt;
  await user.save();

  try {
    await sendEmail({
      to: email,
      subject: 'Your login OTP',
      text: `Your login code is: ${otpPlain}`,
      html: `<p>Your login code is: <strong>${otpPlain}</strong></p>`,
    });
  } catch (emailError) {
    user.otp = undefined;
    user.otpExpiresAt = undefined;
    await user.save();
    res.status(503);
    throw new Error('Email service is not configured. OTP cannot be sent.');
  }

  res.json({ message: 'Login OTP sent to email' });
});

// POST /api/auth/verify-login-otp
export const verifyLoginOtp = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    res.status(400);
    throw new Error('Email and OTP are required');
  }

  const user = await User.findOne({ email });
  if (!user || !user.otp) {
    res.status(400);
    throw new Error('Invalid request');
  }

  if (user.otpExpiresAt && user.otpExpiresAt < Date.now()) {
    res.status(400);
    throw new Error('OTP has expired');
  }

  const match = await bcrypt.compare(otp, user.otp);
  if (!match) {
    res.status(400);
    throw new Error('Invalid OTP');
  }

  user.otp = undefined;
  user.otpExpiresAt = undefined;
  await user.save();

  const token = generateToken(user._id);

  res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      isEmailVerified: user.isEmailVerified,
    },
  });
});

// GET /api/auth/profile
export const profile = asyncHandler(async (req, res) => {
  const user = req.user;
  if (!user) {
    res.status(401);
    throw new Error('Not authorized');
  }

  res.json({
    id: user._id,
    name: user.name,
    email: user.email,
    isEmailVerified: user.isEmailVerified,
  });
});

export default {
  register,
  verifyRegisterOtp,
  login,
  verifyLoginOtp,
  profile,
};
