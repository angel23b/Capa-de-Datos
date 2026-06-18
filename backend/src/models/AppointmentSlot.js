import { DataTypes, Model } from 'sequelize';

export class AppointmentSlot extends Model {}

export function initAppointmentSlotModel(sequelize) {
  AppointmentSlot.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      dayLabel: {
        type: DataTypes.STRING(60),
        allowNull: false,
      },
      timeLabel: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('available', 'reserved'),
        allowNull: false,
        defaultValue: 'available',
      },
    },
    {
      sequelize,
      modelName: 'AppointmentSlot',
      tableName: 'appointment_slots',
      underscored: true,
      timestamps: true,
    }
  );

  return AppointmentSlot;
}