import PlaceholderPage from '../components/PlaceholderPage';

export default function AdminAppointmentsPage() {
  return (
    <PlaceholderPage
      eyebrow="Citas"
      title="Administración de citas"
      description="Supervisa reservas, horarios, asignación de veterinarios y estados de atención."
      points={[
        'Más adelante se integrarán agendas y confirmaciones.',
        'Podremos cambiar estados de cita y filtrar por profesional.',
        'La experiencia administrativa ya comparte la misma base visual.',
      ]}
      actionTo="/admin/sales"
      actionLabel="Ver ventas"
    />
  );
}