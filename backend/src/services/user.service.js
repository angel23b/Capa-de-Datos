import { Op } from 'sequelize';
import { User } from '../models/index.js';
import { hashPassword } from '../utils/password.js';

export function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone,
    status: user.status,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export async function getAdminUsers() {
  const users = await User.findAll({ order: [['createdAt', 'DESC']] });
  return users.map((user) => sanitizeUser(user));
}

export async function createAdminUser(payload) {
  if (!payload.name || !payload.email || !payload.password) {
    const error = new Error('Debes completar nombre, correo y contraseña.');
    error.statusCode = 400;
    throw error;
  }

  const existingUser = await User.findOne({ where: { email: payload.email } });

  if (existingUser) {
    const error = new Error('Ya existe un usuario con ese correo electrónico.');
    error.statusCode = 409;
    throw error;
  }

  const user = await User.create({
    name: payload.name,
    email: payload.email,
    passwordHash: await hashPassword(payload.password),
    role: payload.role || 'client',
    phone: payload.phone || null,
    status: payload.status || 'active',
  });

  return sanitizeUser(user);
}

export async function updateAdminUser(userId, payload) {
  const user = await User.findByPk(userId);

  if (!user) {
    const error = new Error('Usuario no encontrado.');
    error.statusCode = 404;
    throw error;
  }

  if (payload.email && payload.email !== user.email) {
    const existingUser = await User.findOne({
      where: {
        email: payload.email,
        id: {
          [Op.ne]: user.id,
        },
      },
    });

    if (existingUser) {
      const error = new Error('Ya existe otro usuario con ese correo electrónico.');
      error.statusCode = 409;
      throw error;
    }
  }

  const nextValues = {
    name: payload.name ?? user.name,
    email: payload.email ?? user.email,
    role: payload.role ?? user.role,
    phone: payload.phone ?? user.phone,
    status: payload.status ?? user.status,
  };

  if (payload.password) {
    nextValues.passwordHash = await hashPassword(payload.password);
  }

  await user.update(nextValues);

  return sanitizeUser(user);
}

export async function deleteAdminUser(userId, currentUserId) {
  if (Number(userId) === Number(currentUserId)) {
    const error = new Error('No puedes eliminar tu propia cuenta desde esta sesión.');
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findByPk(userId);

  if (!user) {
    const error = new Error('Usuario no encontrado.');
    error.statusCode = 404;
    throw error;
  }

  await user.destroy();

  return { message: 'Usuario eliminado correctamente.' };
}