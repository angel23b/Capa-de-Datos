import { Op } from 'sequelize';
import { AppointmentSlot, Product } from '../models/index.js';

function sanitizeProduct(product) {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    price: Number(product.price),
    stock: product.stock,
    status: product.status,
    description: product.description,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

export async function seedCatalog() {
  const products = [
    {
      name: 'Alimento Premium Adulto',
      category: 'Alimento',
      price: 42.5,
      stock: 18,
      description: 'Nutrición completa para perros adultos con alto valor proteico.',
    },
    {
      name: 'Juguete Dental',
      category: 'Accesorios',
      price: 12.99,
      stock: 36,
      description: 'Juguete resistente para limpieza dental y estimulación.',
    },
    {
      name: 'Shampoo Dermatológico',
      category: 'Higiene',
      price: 16.9,
      stock: 9,
      description: 'Shampoo suave para piel sensible y cuidado dermatológico.',
    },
    {
      name: 'Collar Reflectivo',
      category: 'Accesorios',
      price: 8.5,
      stock: 24,
      description: 'Collar seguro para paseos nocturnos y mayor visibilidad.',
    },
  ];

  for (const product of products) {
    const existingProduct = await Product.findOne({ where: { name: product.name } });

    if (!existingProduct) {
      await Product.create(product);
    }
  }

  const slots = [
    { dayLabel: 'Hoy', timeLabel: '10:00', status: 'available' },
    { dayLabel: 'Hoy', timeLabel: '14:30', status: 'available' },
    { dayLabel: 'Mañana', timeLabel: '09:00', status: 'available' },
    { dayLabel: 'Mañana', timeLabel: '16:00', status: 'reserved' },
  ];

  for (const slot of slots) {
    const existingSlot = await AppointmentSlot.findOne({
      where: {
        dayLabel: slot.dayLabel,
        timeLabel: slot.timeLabel,
      },
    });

    if (!existingSlot) {
      await AppointmentSlot.create(slot);
    }
  }
}

export async function getCatalogProducts() {
  const products = await Product.findAll({
    where: { status: 'active' },
    order: [
      ['stock', 'DESC'],
      ['createdAt', 'DESC'],
    ],
  });

  return products.map((product) => sanitizeProduct(product));
}

export async function getAdminProducts() {
  const products = await Product.findAll({
    order: [
      ['createdAt', 'DESC'],
      ['stock', 'DESC'],
    ],
  });

  return products.map((product) => sanitizeProduct(product));
}

export async function createProduct(payload) {
  if (!payload.name || !payload.category || payload.price === undefined) {
    const error = new Error('Debes completar nombre, categoría y precio.');
    error.statusCode = 400;
    throw error;
  }

  const product = await Product.create({
    name: payload.name,
    category: payload.category,
    price: payload.price,
    stock: payload.stock ?? 0,
    status: payload.status || 'active',
    description: payload.description || null,
  });

  return sanitizeProduct(product);
}

export async function updateProduct(productId, payload) {
  const product = await Product.findByPk(productId);

  if (!product) {
    const error = new Error('Producto no encontrado.');
    error.statusCode = 404;
    throw error;
  }

  await product.update({
    name: payload.name ?? product.name,
    category: payload.category ?? product.category,
    price: payload.price ?? product.price,
    stock: payload.stock ?? product.stock,
    status: payload.status ?? product.status,
    description: payload.description ?? product.description,
  });

  return sanitizeProduct(product);
}

export async function deleteProduct(productId) {
  const product = await Product.findByPk(productId);

  if (!product) {
    const error = new Error('Producto no encontrado.');
    error.statusCode = 404;
    throw error;
  }

  await product.destroy();

  return { message: 'Producto eliminado correctamente.' };
}

export async function getAvailableSlots() {
  const slots = await AppointmentSlot.findAll({
    where: { status: 'available' },
    order: [
      ['createdAt', 'ASC'],
      ['timeLabel', 'ASC'],
    ],
  });

  return slots.map((slot) => ({
    id: slot.id,
    day: slot.dayLabel,
    time: slot.timeLabel,
    status: slot.status,
  }));
}

export async function getCatalogSummary() {
  const activeProducts = await Product.count({ where: { status: 'active' } });
  const lowStockProducts = await Product.count({
    where: {
      stock: {
        [Op.lt]: 10,
      },
    },
  });

  return {
    activeProducts,
    lowStockProducts,
  };
}