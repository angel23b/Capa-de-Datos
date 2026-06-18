import { Op } from 'sequelize';
import { User } from '../models/index.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { signAuthToken } from '../utils/jwt.js';
import { sanitizeUser } from './user.service.js';

export async function registerUser(payload) {
  const existingUser = await User.findOne({
    where: {
      [Op.or]: [{ email: payload.email }],
    },
  });

  if (existingUser) {
    const error = new Error('Ya existe una cuenta con ese correo electrónico.');
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await hashPassword(payload.password);

  const user = await User.create({
    name: payload.name,
    email: payload.email,
    passwordHash,
    role: payload.role || 'client',
    phone: payload.phone || null,
  });

  const token = signAuthToken(user);

  return {
    token,
    user: sanitizeUser(user),
  };
}

export async function loginUser(payload) {
  const user = await User.findOne({ where: { email: payload.email } });

  if (!user) {
    const error = new Error('Credenciales inválidas.');
    error.statusCode = 401;
    throw error;
  }

  const passwordMatches = await comparePassword(payload.password, user.passwordHash);

  if (!passwordMatches) {
    const error = new Error('Credenciales inválidas.');
    error.statusCode = 401;
    throw error;
  }

  if (user.status !== 'active') {
    const error = new Error('La cuenta se encuentra inactiva.');
    error.statusCode = 403;
    throw error;
  }

  return {
    token: signAuthToken(user),
    user: sanitizeUser(user),
  };
}

export async function getProfileById(userId) {
  const user = await User.findByPk(userId);

  if (!user) {
    const error = new Error('Usuario no encontrado.');
    error.statusCode = 404;
    throw error;
  }

  return sanitizeUser(user);
}

export async function seedDemoUsers() {
  const demoUsers = [
    {
      name: 'Andrea Salas',
      email: 'cliente@petcenter.com',
      password: 'secret123',
      role: 'client',
    },
    {
      name: 'Admin Pet Center',
      email: 'admin@petcenter.com',
      password: 'secret123',
      role: 'admin',
    },
  ];

  for (const demoUser of demoUsers) {
    const user = await User.findOne({ where: { email: demoUser.email } });

    if (!user) {
      await User.create({
        name: demoUser.name,
        email: demoUser.email,
        passwordHash: await hashPassword(demoUser.password),
        role: demoUser.role,
      });
    }
  }
}