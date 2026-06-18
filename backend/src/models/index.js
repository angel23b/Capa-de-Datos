import { sequelize } from '../database/sequelize.js';
import { initUserModel } from './User.js';
import { initProductModel } from './Product.js';
import { initAppointmentSlotModel } from './AppointmentSlot.js';

export const User = initUserModel(sequelize);
export const Product = initProductModel(sequelize);
export const AppointmentSlot = initAppointmentSlotModel(sequelize);

export async function syncDatabase() {
  await sequelize.authenticate();
  await sequelize.sync();
}