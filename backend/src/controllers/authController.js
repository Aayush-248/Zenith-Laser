import { login, register } from '../services/authService.js';

function validateCredentials({ name, email, password }, requireName = false) {
  if (requireName && (typeof name !== 'string' || name.trim().length < 2)) {
    const error = new Error('Name must be at least 2 characters');
    error.status = 400;
    throw error;
  }

  if (typeof email !== 'string' || !email.includes('@')) {
    const error = new Error('A valid email is required');
    error.status = 400;
    throw error;
  }

  if (typeof password !== 'string' || password.length < 8) {
    const error = new Error('Password must be at least 8 characters');
    error.status = 400;
    throw error;
  }
}

export async function registerUser(req, res, next) {
  try {
    validateCredentials(req.body, true);
    const result = await register(req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

export async function loginUser(req, res, next) {
  try {
    validateCredentials(req.body);
    const result = await login(req.body);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

