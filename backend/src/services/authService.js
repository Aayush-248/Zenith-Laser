import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { env } from '../config/env.js';

const SALT_ROUNDS = 12;

function issueToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn },
  );
}

export async function register({ name, email, password }) {
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      passwordHash,
    });

    return {
      user: user.toJSON(),
      token: issueToken(user),
    };
  } catch (error) {
    if (error?.code === 11000) {
      error.status = 409;
      error.message = 'An account with this email already exists';
    }
    throw error;
  }
}

export async function login({ email, password }) {
  const user = await User.findOne({ email: email.toLowerCase() }).select(
    '+passwordHash',
  );

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    const error = new Error('Invalid email or password');
    error.status = 401;
    throw error;
  }

  return {
    user: user.toJSON(),
    token: issueToken(user),
  };
}

