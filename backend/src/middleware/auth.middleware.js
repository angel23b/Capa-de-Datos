import { verifyAuthToken } from '../utils/jwt.js';
import { getProfileById } from '../services/auth.service.js';

export async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No autorizado.' });
  }

  try {
    const token = authHeader.slice(7);
    const decoded = verifyAuthToken(token);
    const user = await getProfileById(Number(decoded.sub));

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Token inválido o expirado.' });
  }
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'No autorizado.' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'No tienes permisos para acceder a este recurso.' });
    }

    next();
  };
}