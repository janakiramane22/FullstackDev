const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

/**
 * Sign a JWT access token for an authenticated admin.
 */
const generateToken = (admin) => {
  return jwt.sign(
    {
      id: admin._id,
      username: admin.username,
      role: admin.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
};

/**
 * Strip sensitive fields before returning admin data in API responses.
 */
const formatAdmin = (admin) => ({
  id: admin._id,
  firstName: admin.firstName,
  lastName: admin.lastName,
  username: admin.username,
  phoneNumber: admin.phoneNumber,
  email: admin.email,
  role: admin.role,
  createdAt: admin.createdAt,
});

/**
 * Build a unique username derived from the email local-part or name.
 */
const buildUniqueUsername = async (email, firstName, lastName) => {
  const emailBase = (email.split('@')[0] || `${firstName}.${lastName}`)
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '');
  const base = emailBase.length >= 3 ? emailBase : `admin_${emailBase || 'user'}`;

  let candidate = base;
  let suffix = 1;
  while (await Admin.exists({ username: candidate })) {
    candidate = `${base}${suffix}`;
    suffix += 1;
  }
  return candidate;
};

/**
 * POST /api/auth/register
 * Register a new admin account with hashed password and return a JWT.
 */
const registerAdmin = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      phoneNumber,
      email,
      password,
      confirmPassword,
    } = req.body;

    if (
      !firstName?.trim() ||
      !lastName?.trim() ||
      !phoneNumber?.trim() ||
      !email?.trim() ||
      !password ||
      !confirmPassword
    ) {
      return res.status(400).json({
        success: false,
        message: 'All registration fields are required.',
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.',
      });
    }

    const cleanedPhone = phoneNumber.trim();
    if (!/^[+\d\s()-]{7,20}$/.test(cleanedPhone)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid phone number.',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Create password and confirm password do not match.',
      });
    }

    const existingAdmin = await Admin.findOne({ email: normalizedEmail });
    if (existingAdmin) {
      return res.status(409).json({
        success: false,
        message: 'An admin account with this email already exists.',
      });
    }

    const username = await buildUniqueUsername(normalizedEmail, firstName, lastName);

    const admin = await Admin.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username,
      phoneNumber: cleanedPhone,
      email: normalizedEmail,
      password,
      role: 'admin',
    });

    const token = generateToken(admin);

    return res.status(201).json({
      success: true,
      message: 'Admin registered successfully.',
      token,
      admin: formatAdmin(admin),
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'An account with that email or username already exists.',
      });
    }
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error during registration.',
    });
  }
};

/**
 * POST /api/auth/login
 * Authenticate an admin using username (or email) and password.
 */
const loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username?.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required.',
      });
    }

    const identifier = username.trim().toLowerCase();
    const admin = await Admin.findOne({
      $or: [{ username: identifier }, { email: identifier }],
    }).select('+password');

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password.',
      });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password.',
      });
    }

    const token = generateToken(admin);

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      token,
      admin: formatAdmin(admin),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error during login.',
    });
  }
};

/**
 * GET /api/auth/me
 * Return the authenticated admin's profile.
 */
const getAdminProfile = async (req, res) => {
  return res.status(200).json({
    success: true,
    admin: formatAdmin(req.admin),
  });
};

module.exports = {
  registerAdmin,
  loginAdmin,
  getAdminProfile,
};
