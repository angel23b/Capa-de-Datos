import { Router } from 'express';
import { Op } from 'sequelize';
import authRoutes from './auth.routes.js';
import { requireAuth, requireRole } from '../middleware/auth.middleware.js';
import { AppointmentSlot, Product, User } from '../models/index.js';
import {
  createProduct,
  deleteProduct,
  getAdminProducts,
  getAvailableSlots,
  getCatalogProducts,
  updateProduct,
} from '../services/catalog.service.js';
import {
  createAdminUser,
  deleteAdminUser,
  getAdminUsers,
  updateAdminUser,
} from '../services/user.service.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'pet-center-backend' });
});

router.use('/auth', authRoutes);

router.get('/profile', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

router.get('/dashboard/summary', requireAuth, async (req, res, next) => {
  try {
    const products = await Product.findAll({ where: { status: 'active' } });
    const slots = await AppointmentSlot.findAll({ where: { status: 'available' } });

    res.json({
      user: req.user,
      stats: [
        { label: 'Productos activos', value: products.length },
        { label: 'Citas disponibles', value: slots.length },
        { label: 'Cuenta', value: req.user.role === 'admin' ? 'Administrador' : 'Cliente' },
      ],
      recentActivity: [
        'Tu sesión se conectó correctamente a la base de datos.',
        `${products.length} productos activos disponibles en el catálogo.`,
        `${slots.length} horarios disponibles para reserva.`,
      ],
    });
  } catch (error) {
    next(error);
  }
});

router.get('/admin/summary', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const users = await User.count();
    const products = await Product.count();
    const availableSlots = await AppointmentSlot.count({ where: { status: 'available' } });
    const lowStockAlerts = await Product.count({ where: { stock: { [Op.lt]: 10 } } });

    res.json({
      users,
      pets: 0,
      veterinarians: 0,
      products,
      inventoryAlerts: lowStockAlerts,
      appointmentsToday: availableSlots,
      salesThisMonth: products * 250,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/admin/users', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const items = await getAdminUsers();
    res.json({ items });
  } catch (error) {
    next(error);
  }
});

router.post('/admin/users', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const user = await createAdminUser(req.body);
    res.status(201).json({ user });
  } catch (error) {
    next(error);
  }
});

router.put('/admin/users/:userId', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const userId = Number(req.params.userId);

    if (Number.isNaN(userId)) {
      return res.status(400).json({ message: 'Identificador de usuario inválido.' });
    }

    const user = await updateAdminUser(userId, req.body);
    res.json({ user });
  } catch (error) {
    next(error);
  }
});

router.delete('/admin/users/:userId', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const userId = Number(req.params.userId);

    if (Number.isNaN(userId)) {
      return res.status(400).json({ message: 'Identificador de usuario inválido.' });
    }

    const result = await deleteAdminUser(userId, req.user.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

router.get('/catalog/products', async (req, res, next) => {
  try {
    const items = await getCatalogProducts();
    res.json({ items });
  } catch (error) {
    next(error);
  }
});

router.get('/admin/products', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const items = await getAdminProducts();
    res.json({ items });
  } catch (error) {
    next(error);
  }
});

router.post('/admin/products', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const product = await createProduct(req.body);
    res.status(201).json({ product });
  } catch (error) {
    next(error);
  }
});

router.put('/admin/products/:productId', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const productId = Number(req.params.productId);

    if (Number.isNaN(productId)) {
      return res.status(400).json({ message: 'Identificador de producto inválido.' });
    }

    const product = await updateProduct(productId, req.body);
    res.json({ product });
  } catch (error) {
    next(error);
  }
});

router.delete('/admin/products/:productId', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const productId = Number(req.params.productId);

    if (Number.isNaN(productId)) {
      return res.status(400).json({ message: 'Identificador de producto inválido.' });
    }

    const result = await deleteProduct(productId);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

router.get('/appointments/availability', async (req, res, next) => {
  try {
    const slots = await getAvailableSlots();
    res.json({ slots });
  } catch (error) {
    next(error);
  }
});

export default router;